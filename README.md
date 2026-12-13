# PulseGarden

PulseGarden is a privacy-focused desktop wellness application built with Electron, React, and Vite. Its long-term vision is to help people check in with themselves through real-time human sensing, then turn genuine physiological signals into a calm, interactive digital garden.

The experience is designed to make wellness awareness feel approachable: a person can notice patterns, care for a virtual garden, and take part in small, positive rituals. PulseGarden is intended for general wellness and reflection, not medical diagnosis or treatment.

**Project status: early UI prototype.** SmartSpectra, camera sensing, and physiological measurements are not integrated or working yet.

## What works today

- A dark botanical desktop interface with Home, Wellness, Garden, Insights, Settings, and About views.
- A camera information dialog that explains the current sensing status.
- Local navigation between the views and a responsive layout.
- Electron development and Vite production-build scripts.

The garden and wellness screens are currently presentation UI. Garden actions do not use physiological data. The camera dialog is informational: PulseGarden does not request camera permission or access a camera. Sensing status is **Not connected**, and readings are **Unavailable**.

## Planned features

These features are part of the product vision and are not implemented:

- **Breathing awareness:** show breathing signals produced by a real, supported sensing session.
- **Pulse visualization:** visualize pulse signals from genuine SDK output.
- **Bloom Quest:** a future guided wellness activity connected to real, consented sensing.
- **Daily Bloom Journey:** a future daily reflection and garden journey that develops from authentic user activity and signals.
- **Presage SmartSpectra integration:** connect the official Node.js/Electron SDK and present actual SDK status and metrics.

No simulated physiological values should be used to fill these future views.

## Technology and architecture

- **Electron** creates the desktop window and loads the built application.
- **React** renders the interface from src/main.jsx and src/ui/.
- **Vite** serves the renderer during development and builds static files into dist/.
- **Electron main process:** electron/main.js.
- **Electron preload:** electron/preload.js; it currently exposes no renderer APIs.

The Electron window keeps contextIsolation, sandbox, and webSecurity enabled, with renderer Node.js integration disabled. Development loads Vite from http://127.0.0.1:5173; packaged mode loads dist/index.html.

## Windows setup and development

Install Node.js and npm, then open PowerShell or Command Prompt in the project folder. Run:

    cd C:\path\to\pulsegarden
    npm ci
    npm run start

npm run start starts Vite on 127.0.0.1:5173, waits for it to be available, and then launches Electron.

Available scripts from package.json:

| Command | Purpose |
| --- | --- |
| npm run start | Start the Vite development server and Electron together. |
| npm run dev | Start Vite only. |
| npm run electron | Launch Electron; for development, Vite must already be serving on port 5173. |
| npm run build | Build the renderer into dist/. This does not create a Windows installer. |
| npm run preview | Preview the Vite production build in a browser. |

The project does not currently declare a Node.js engines range. Use a supported Node.js LTS release and the checked-in package-lock.json for repeatable dependency installation.

## SmartSpectra integration plan

The official Presage SmartSpectra Node.js SDK is not installed in this project. When integration begins, the plan is to:

1. Add the official SDK and confirm the supported runtime, metrics, and Windows packaging requirements.
2. Keep Electron's existing sandbox, context isolation, and disabled renderer Node integration.
3. Connect the SDK through its documented Electron main/preload IPC bridge and a narrowly scoped renderer interface.
4. Start capture only after a clear, user-initiated consent flow; provide a visible way to stop it.
5. Map actual SDK lifecycle, validation, error, and metric events to the interface. Until those events arrive from the real SDK, the UI will continue to show **Not connected** and **Unavailable**.

SDK setup must not place credentials in application source, a committed file, or Vite's public VITE_* environment variables. The credential flow for local development and public distribution still needs to be selected; desktop-app credentials should not be treated as secrets embedded in a distributable client.

## Camera, privacy, and data handling

### Current behavior

- PulseGarden does not request camera permission or access the camera.
- The camera dialog only describes the current state; it does not grant consent or start sensing.
- SmartSpectra is not integrated, so the application does not collect physiological readings.
- The current prototype has no sensing-data storage or upload path.

### Principles for future sensing

- Obtain explicit, informed consent before any camera capture starts, and make stopping capture straightforward.
- Request only the permissions needed for the user-selected feature.
- Keep sensor and measurement data handling minimal and explain what is processed, retained, or transmitted before enabling it.
- Never display placeholder or fabricated values as measured physiology.
- Keep API credentials out of source control and renderer-public build variables.

These principles describe the intended implementation; they do not imply that future data retention, encryption, or account features already exist.

## Repository

[github.com/kirfi02/pulsegarden](https://github.com/kirfi02/pulsegarden)
