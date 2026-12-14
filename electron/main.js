const { app, BrowserWindow, ipcMain, session, MessageChannelMain } = require('electron')
const path = require('node:path')
const { fileURLToPath } = require('node:url')
const fs = require('node:fs')

// Local development credentials are loaded only by Electron main. Packaged
// releases must obtain credentials through an appropriately secured service.
const localEnvPath = path.resolve(__dirname, '..', '.env')
if (!app.isPackaged && fs.existsSync(localEnvPath) && typeof process.loadEnvFile === 'function') {
  process.loadEnvFile(localEnvPath)
}

const isDevelopment = !app.isPackaged
const developmentUrl = 'http://127.0.0.1:5173'
const packagedPagePath = path.resolve(__dirname, '..', 'dist', 'index.html')
const cameraAuthorizationTtlMs = 15000
const cameraAuthorizations = new Map()

let mainWindow = null
let sensingSession = null
let sdkInstance = null
let sdkCleanupPromise = Promise.resolve()
let latestFrameTimestampUs = -1
let acceptedFrames = 0
let fpsWindowStart = 0
let lastFrameLogAt = 0
let diagnosticFrameCount = 0
let diagnosticFrameWindowStart = 0

function diagnosticLog(event, details = {}) {
  // Callers pass only fixed diagnostic fields. Never include SDK objects,
  // buffers, metric values, camera data, or credentials here.
  console.info(`[PulseGarden sensing] ${JSON.stringify({ at: new Date().toISOString(), event, ...details })}`)
}

function isPulseGardenUrl(rawUrl) {
  if (!rawUrl) return false

  try {
    const url = new URL(rawUrl)

    if (isDevelopment) {
      return url.origin === new URL(developmentUrl).origin
    }

    if (url.protocol !== 'file:') return false
    return path.resolve(fileURLToPath(url)).toLowerCase() === packagedPagePath.toLowerCase()
  } catch {
    return false
  }
}

function isTrustedMainFrame(webContents, requestingUrl) {
  return Boolean(
    mainWindow &&
    !mainWindow.isDestroyed() &&
    webContents === mainWindow.webContents &&
    !webContents.isDestroyed() &&
    isPulseGardenUrl(webContents.getURL()) &&
    isPulseGardenUrl(requestingUrl || webContents.getURL()),
  )
}

function hasCameraAuthorization(webContents) {
  if (!webContents || webContents.isDestroyed()) return false

  const authorization = cameraAuthorizations.get(webContents.id)
  if (!authorization) return false
  if (Date.now() > authorization.expiresAt) {
    cameraAuthorizations.delete(webContents.id)
    return false
  }

  return true
}

function installPermissionRestrictions() {
  const appSession = session.defaultSession

  // Checks remain denied unless a short-lived authorization was issued after
  // the explicit in-app consent action.
  appSession.setPermissionCheckHandler((webContents, permission, _origin, details) => {
    if (permission !== 'media' || details?.mediaType !== 'video' || details?.isMainFrame !== true) return false
    return isTrustedMainFrame(webContents, details?.requestingUrl) && hasCameraAuthorization(webContents)
  })

  appSession.setPermissionRequestHandler((webContents, permission, callback, details) => {
    const videoOnly = Array.isArray(details?.mediaTypes) &&
      details.mediaTypes.length === 1 &&
      details.mediaTypes[0] === 'video'
    const allowed = permission === 'media' &&
      videoOnly &&
      details?.isMainFrame === true &&
      isTrustedMainFrame(webContents, details?.requestingUrl) &&
      hasCameraAuthorization(webContents)

    callback(allowed)
  })
}

function registerCameraConsentBridge() {
  ipcMain.handle('camera:authorize-next-request', (event) => {
    if (event.senderFrame !== event.sender.mainFrame ||
        !isTrustedMainFrame(event.sender, event.senderFrame.url)) {
      return false
    }

    cameraAuthorizations.set(event.sender.id, { expiresAt: Date.now() + cameraAuthorizationTtlMs, captureConfirmed: false })
    return true
  })

  ipcMain.handle('camera:clear-authorization', (event) => {
    if (event.senderFrame === event.sender.mainFrame &&
        isTrustedMainFrame(event.sender, event.senderFrame.url)) {
      cameraAuthorizations.delete(event.sender.id)
    }
  })

  ipcMain.handle('camera:confirm-capture', (event) => {
    if (event.senderFrame !== event.sender.mainFrame ||
        !isTrustedMainFrame(event.sender, event.senderFrame.url) ||
        !hasCameraAuthorization(event.sender)) return false
    const authorization = cameraAuthorizations.get(event.sender.id)
    if (!authorization) return false
    authorization.captureConfirmed = true
    return true
  })
}

function sendSensingEvent(type, details = {}, expectedSession = null) {
  if (expectedSession && sensingSession !== expectedSession) return false
  const contents = (expectedSession || sensingSession)?.webContents
  if (!contents || contents.isDestroyed()) return
  contents.send('sensing:event', { type, ...details })
  return true
}

function safeError(error, fallback) {
  let message = typeof error?.message === 'string' ? error.message : fallback
  if (process.env.SMARTSPECTRA_API_KEY) message = message.replaceAll(process.env.SMARTSPECTRA_API_KEY, '[redacted]')
  message = message.replace(/(api[_ -]?key\s*[:=]\s*)\S+/ig, '$1[redacted]')
  return message.slice(0, 300)
}

function sdkErrorDetails(error, origin, fallback) {
  const code = Number.isInteger(error?.code) ? error.code : null
  const sdkErrors = require('@smartspectra/node-sdk').SmartSpectraErrorCode
  const codeName = code === null ? null : Object.entries(sdkErrors || {}).find(([, value]) => value === code)?.[0] || null
  return {
    origin,
    code,
    codeName,
    message: safeError(error, fallback),
    retryable: typeof error?.retryable === 'boolean' ? error.retryable : null,
  }
}

function publishSensingError(error, origin, fallback, ownerSession) {
  const details = sdkErrorDetails(error, origin, fallback)
  if (sensingSession !== ownerSession) {
    diagnosticLog('stale-sdk-error', details)
    return
  }
  if (ownerSession.errorPublished) return
  ownerSession.errorPublished = true
  clearTimeout(ownerSession.processingErrorTimer)
  ownerSession.processingErrorTimer = null
  diagnosticLog('sdk-error', details)
  sendSensingEvent('status', { status: 'error', error: details, message: details.message }, ownerSession)
}

function ensureTrustedSensingSender(event) {
  return event.senderFrame === event.sender.mainFrame &&
    isTrustedMainFrame(event.sender, event.senderFrame.url)
}

async function destroySdk() {
  const sdk = sdkInstance
  sdkInstance = null
  if (!sdk) return
  try { await sdk.stopAsync() } catch { /* SDK may not have reached running state. */ }
  try { await sdk.destroy() } catch { /* Continue releasing the session and port. */ }
}

function closeSensingSession(expectedSession = null) {
  const current = sensingSession
  if (!current || (expectedSession && current !== expectedSession)) return false
  sensingSession = null
  clearTimeout(current?.processingErrorTimer)
  current.processingErrorTimer = null
  current?.port?.close()
  latestFrameTimestampUs = -1
  acceptedFrames = 0
  sdkCleanupPromise = destroySdk()
  return true
}

async function startSensingSession(event) {
  await sdkCleanupPromise
  if (!ensureTrustedSensingSender(event)) throw new Error('The sensing request came from an untrusted page.')
  if (sensingSession) throw new Error('A sensing session is already active.')
  const authorization = cameraAuthorizations.get(event.sender.id)
  if (!authorization?.captureConfirmed || Date.now() > authorization.expiresAt) {
    throw new Error('Camera consent must be completed before starting sensing.')
  }
  if (!process.env.SMARTSPECTRA_API_KEY) throw new Error('SmartSpectra is not configured. Add SMARTSPECTRA_API_KEY to your local .env file.')

  sendSensingEvent('status', { status: 'initializing' })
  let sdk
  let startedSession = null
  try {
    const sdkPackage = require('@smartspectra/node-sdk')
    const { decodeMetrics } = require('@smartspectra/node-sdk/messages')
    const { SmartSpectraSDK, PixelFormat, FrameTransform, MetricType, breathingMetrics } = sdkPackage
    const requestedMetrics = [...breathingMetrics, MetricType.PULSE_RATE]
    diagnosticLog('sdk-initializing', {
      sdkVersion: require('@smartspectra/node-sdk/package.json').version,
      requestedMetrics,
      telemetryEnabled: false,
      input: 'custom-rgb', width: 1280, height: 720, strideBytes: 3840,
      targetFramesPerSecond: 30,
    })
    sdk = new SmartSpectraSDK({
      apiKey: process.env.SMARTSPECTRA_API_KEY,
      requestedMetrics,
      enableTelemetry: false,
    })
    sdk.useCustomInput(FrameTransform.kMirrorHorizontal)

    const { port1, port2 } = new MessageChannelMain()
    startedSession = { webContents: event.sender, port: port1, pixelFormat: PixelFormat.kRGB, errorPublished: false, processingErrorTimer: null }
    sensingSession = startedSession
    latestFrameTimestampUs = -1
    acceptedFrames = 0
    fpsWindowStart = Date.now()
    diagnosticFrameCount = 0
    diagnosticFrameWindowStart = fpsWindowStart
    lastFrameLogAt = fpsWindowStart
    port1.on('message', ({ data }) => receiveFrame(data, startedSession))
    port1.start()
    event.sender.postMessage('sensing:frame-port', null, [port2])

    sdk.on('processingStatus', (status) => {
      const statusName = Object.entries(sdkPackage.ProcessingStatus || {}).find(([, value]) => value === status)?.[0] || 'unknown'
      const isActiveSession = sensingSession === startedSession
      diagnosticLog(isActiveSession ? 'processing-status' : 'stale-processing-status', { status, statusName })
      if (!isActiveSession) return
      if (status === sdkPackage.ProcessingStatus?.kRunning) {
        // The processing graph is running; metrics remain unavailable until a
        // valid metric payload arrives from the SDK.
        sendSensingEvent('status', { status: 'measurement-unavailable' }, startedSession)
      } else if (status === sdkPackage.ProcessingStatus?.kStarting) {
        sendSensingEvent('status', { status: 'initializing' }, startedSession)
      } else if (status === sdkPackage.ProcessingStatus?.kError) {
        // The SDK reports the numeric status and the detailed error through
        // separate callbacks. Give its documented `error` event a chance to
        // arrive before showing a fallback that has no original code/message.
        clearTimeout(startedSession.processingErrorTimer)
        startedSession.processingErrorTimer = setTimeout(() => {
          if (sensingSession !== startedSession) return
          startedSession.processingErrorTimer = null
          publishSensingError({ message: 'SDK entered kError without emitting its detailed error event.' }, 'processingStatus', 'SmartSpectra processing failed.', startedSession)
        }, 500)
      }
    })
    sdk.on('metrics', (buffer) => {
      if (sensingSession !== startedSession) {
        diagnosticLog('stale-sdk-metrics', { ignored: true })
        return
      }
      try {
        const decoded = decodeMetrics(buffer)
        if (!decoded || Buffer.isBuffer(decoded)) throw new Error('SmartSpectra returned undecoded metric data.')
        const breathingRate = decoded?.breathing?.rate?.at(-1)?.value
        const pulseRate = decoded?.cardio?.pulseRate?.at(-1)?.value
        const metrics = {
          breathingRate: Number.isFinite(breathingRate) ? breathingRate : null,
          pulseRate: Number.isFinite(pulseRate) ? pulseRate : null,
        }
        const hasMetric = metrics.breathingRate !== null || metrics.pulseRate !== null
        diagnosticLog('metrics-decoded', {
          breathingRateAvailable: metrics.breathingRate !== null,
          pulseRateAvailable: metrics.pulseRate !== null,
        })
        sendSensingEvent('metrics', { status: hasMetric ? 'measuring' : 'measurement-unavailable', metrics }, startedSession)
      } catch (error) {
        publishSensingError(error, 'metric-decoding', 'SmartSpectra metric data could not be decoded.', startedSession)
      }
    })
    sdk.on('error', (code, message, retryable) => {
      publishSensingError({ code, message, retryable }, 'sdk-error-event', 'SmartSpectra encountered an error.', startedSession)
    })
    sdk.on('frameSentThrough', (sent, timestampUs) => {
      if (sensingSession !== startedSession) {
        diagnosticLog('stale-sdk-frame-sent-through', { sent, timestampUs })
        return
      }
      if (sent === false) {
        diagnosticLog('sdk-frame-not-sent-through', { timestampUs })
        return
      }
      startedSession.sdkFramesSent = (startedSession.sdkFramesSent || 0) + 1
      const now = Date.now()
      if (!startedSession.lastSdkFrameLogAt || now - startedSession.lastSdkFrameLogAt >= 5000) {
        diagnosticLog('sdk-frame-processing', {
          framesSentThrough: startedSession.sdkFramesSent,
          timestampUs,
        })
        startedSession.sdkFramesSent = 0
        startedSession.lastSdkFrameLogAt = now
      }
    })
    sdk.on('validationStatus', (code, _timestampUs, hint) => {
      if (sensingSession !== startedSession) {
        diagnosticLog('stale-sdk-validation-status', { code })
        return
      }
      if (code !== 0) {
        const message = safeError({ message: hint }, 'SmartSpectra input validation is unavailable.')
        diagnosticLog('input-validation', { code, message })
        sendSensingEvent('status', { status: 'measurement-unavailable', message }, startedSession)
      }
    })

    sdkInstance = sdk
    sdk.start()
    diagnosticLog('sdk-started', { processingStatus: sdk.processingStatus ?? null })
    sendSensingEvent('status', { status: 'measurement-unavailable' })
    return true
  } catch (error) {
    const details = sdkErrorDetails(error, 'sdk-initialization-or-start', 'SmartSpectra could not be initialized.')
    diagnosticLog('sdk-start-failed', details)
    if (startedSession && sensingSession === startedSession) {
      sendSensingEvent('status', { status: 'error', error: details, message: details.message }, startedSession)
      closeSensingSession(startedSession)
    }
    if (sdk && sdkInstance !== sdk) {
      try { await sdk.destroy() } catch { /* Best-effort cleanup after failed initialization. */ }
    }
    return { ok: false, error: details }
  }
}

function receiveFrame(frame, ownerSession) {
  if (!ownerSession || sensingSession !== ownerSession) return
  const port = ownerSession.port
  if (!port) return
  const reject = (message, error = null) => port.postMessage({ type: 'frame-ack', timestampUs: frame?.timestampUs, accepted: false, message, error })
  if (!frame || frame.type !== 'frame' || !(frame.buffer instanceof ArrayBuffer) ||
      frame.width !== 1280 || frame.height !== 720 || frame.stride !== 3840 ||
      frame.buffer.byteLength !== 1280 * 720 * 3 || !Number.isSafeInteger(frame.timestampUs) ||
      frame.timestampUs <= latestFrameTimestampUs) {
    diagnosticLog('frame-rejected', {
      reason: 'invalid-frame-shape-or-timestamp',
      width: frame?.width ?? null, height: frame?.height ?? null, strideBytes: frame?.stride ?? null,
      byteLength: frame?.buffer?.byteLength ?? null, timestampUs: frame?.timestampUs ?? null,
      previousTimestampUs: latestFrameTimestampUs,
    })
    reject('A frame did not match the required RGB camera format.')
    return
  }
  const previousTimestampUs = latestFrameTimestampUs
  latestFrameTimestampUs = frame.timestampUs
  try {
    const accepted = sdkInstance.sendFrame(Buffer.from(frame.buffer), frame.width, frame.height, frame.stride, ownerSession.pixelFormat, frame.timestampUs)
    if (!accepted) {
      reject('SmartSpectra did not accept the camera frame.')
      return
    }
    acceptedFrames += 1
    diagnosticFrameCount += 1
    const elapsed = Date.now() - fpsWindowStart
    const now = Date.now()
    if (now - lastFrameLogAt >= 5000) {
      const diagnosticElapsed = now - diagnosticFrameWindowStart
      diagnosticLog('frame-delivery', {
        width: frame.width, height: frame.height, strideBytes: frame.stride,
        pixelFormat: ownerSession.pixelFormat, timestampUs: frame.timestampUs,
        timestampDeltaUs: previousTimestampUs < 0 ? null : frame.timestampUs - previousTimestampUs,
        elapsedMs: diagnosticElapsed, acceptedFramesInWindow: diagnosticFrameCount,
        measuredFramesPerSecond: diagnosticElapsed > 0 ? diagnosticFrameCount * 1000 / diagnosticElapsed : null,
      })
      lastFrameLogAt = now
      diagnosticFrameWindowStart = now
      diagnosticFrameCount = 0
    }
    if (elapsed >= 1000) {
      sendSensingEvent('frame-rate', { framesPerSecond: acceptedFrames * 1000 / elapsed })
      fpsWindowStart = Date.now()
      acceptedFrames = 0
    }
    port.postMessage({ type: 'frame-ack', timestampUs: frame.timestampUs, accepted: true })
  } catch (error) {
    const details = sdkErrorDetails(error, 'sendFrame', 'SmartSpectra could not process a camera frame.')
    diagnosticLog('frame-submission-failed', {
      ...details,
      width: frame.width, height: frame.height, strideBytes: frame.stride,
      pixelFormat: sensingSession.pixelFormat, timestampUs: frame.timestampUs,
    })
    reject(`${details.codeName || 'SmartSpectra'}${details.code === null ? '' : ` (${details.code})`}: ${details.message}`, details)
    publishSensingError(error, 'sendFrame', 'SmartSpectra could not process a camera frame.', ownerSession)
  }
}

function registerSensingBridge() {
  ipcMain.handle('sensing:start', startSensingSession)
  ipcMain.handle('sensing:stop', async (event) => {
    if (event.senderFrame !== event.sender.mainFrame || !isTrustedMainFrame(event.sender, event.senderFrame.url)) return false
    closeSensingSession()
    await sdkCleanupPromise
    cameraAuthorizations.delete(event.sender.id)
    sendSensingEvent('status', { status: 'not-connected' })
    return true
  })
}

function createWindow() {
  const window = new BrowserWindow({
    width: 1440,
    height: 960,
    minWidth: 900,
    minHeight: 680,
    backgroundColor: '#041711',
    title: 'PulseGarden',
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      sandbox: true,
      nodeIntegration: false,
      webSecurity: true,
    },
  })

  mainWindow = window
  window.webContents.setWindowOpenHandler(() => ({ action: 'deny' }))
  window.webContents.on('will-navigate', (event, url) => {
    if (!isPulseGardenUrl(url)) event.preventDefault()
  })
  window.webContents.once('destroyed', () => {
    cameraAuthorizations.delete(window.webContents.id)
    if (sensingSession?.webContents === window.webContents) closeSensingSession()
    if (mainWindow === window) mainWindow = null
  })

  if (isDevelopment) {
    window.loadURL(developmentUrl)
  } else {
    window.loadFile(packagedPagePath)
  }
}

app.whenReady().then(() => {
  installPermissionRestrictions()
  registerCameraConsentBridge()
  registerSensingBridge()
  createWindow()

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit()
})
