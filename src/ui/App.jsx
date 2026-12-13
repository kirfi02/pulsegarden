import { useEffect, useRef, useState } from 'react'

const Icon = ({ name, size = 20 }) => {
  const paths = {
    home: <><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z" /></>,
    heart: <path d="M20.8 8.8c0 5.1-8.8 11-8.8 11s-8.8-5.9-8.8-11A4.8 4.8 0 0 1 12 6.2a4.8 4.8 0 0 1 8.8 2.6Z" />,
    leaf: <><path d="M20.5 3.5C10 3.2 4 8 4 14.5a6 6 0 0 0 6.1 6c6.5 0 10.6-6.2 10.4-17Z"/><path d="M3 21c3.1-4.4 6.6-7.6 11.8-11"/></>,
    chart: <><path d="M4 20V11M10 20V5M16 20v-7M22 20V8" /></>,
    gear: <><circle cx="12" cy="12" r="3"/><path d="m19.4 15 .1.1 1.4 1.1-1.4 2.4-1.7-.6a8 8 0 0 1-1.8 1l-.3 1.8h-2.8l-.3-1.8a8 8 0 0 1-1.8-1l-1.7.6-1.4-2.4 1.4-1.1a7 7 0 0 1 0-2l-1.4-1.1 1.4-2.4 1.7.6a8 8 0 0 1 1.8-1l.3-1.8h2.8l.3 1.8a8 8 0 0 1 1.8 1l1.7-.6 1.4 2.4-1.4 1.1a7 7 0 0 1 0 2Z" transform="translate(-1 -1)"/></>,
    info: <><circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-8h.01"/></>,
    camera: <><path d="M4 7h3l1.5-2h7L17 7h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1Z"/><circle cx="12" cy="13" r="3.5"/></>,
    sprout: <><path d="M12 21v-9m0 4c-5.5 0-8-3-8-8 5 0 8 2 8 7m0-1c0-5 2.5-8 8-8 0 5.5-2.5 8-8 8"/></>,
    bolt: <path d="m13 2-9 12h7l-1 8 10-13h-7z" />,
    close: <path d="m6 6 12 12M18 6 6 18" />,
    check: <path d="m5 12 4 4L19 6" />,
  }
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>
}

const navigation = [
  ['Home', 'home'], ['Wellness', 'heart'], ['Garden', 'leaf'], ['Insights', 'chart'], ['Settings', 'gear'], ['About', 'info'],
]

function BotanicalArt() {
  return <svg className="botanical-art" viewBox="0 0 720 410" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="leaf" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#9BEA58"/><stop offset="1" stopColor="#197C42"/></linearGradient>
      <linearGradient id="stem" x1="0" y1="0" x2="1" y2="0"><stop stopColor="#70C46A"/><stop offset="1" stopColor="#235D3B"/></linearGradient>
      <filter id="blur"><feGaussianBlur stdDeviation="17"/></filter>
    </defs>
    <ellipse cx="550" cy="322" rx="152" ry="40" fill="#50D778" opacity=".18" filter="url(#blur)"/>
    <path d="M0 335c119-28 187-18 264 1 90 22 171 11 268-16 74-20 131-19 188-5v95H0z" fill="#06271C" opacity=".72"/>
    <path d="M0 357c136-20 201-8 295 13 116 25 261-35 425-28v68H0z" fill="#041A14" opacity=".7"/>
    <g className="stone-stack"><ellipse cx="552" cy="309" rx="111" ry="26" fill="#263B31"/><path d="M442 285c8-27 26-43 56-48 29-5 83-2 110 10 21 9 33 22 42 39-7 19-44 31-109 31-61 0-91-11-99-32Z" fill="#627568"/><ellipse cx="548" cy="284" rx="103" ry="18" fill="#879386" opacity=".68"/><path d="M469 238c7-24 25-41 50-46 25-5 63-1 85 8 18 8 29 21 35 37-9 16-40 25-89 25s-72-8-81-24Z" fill="#52675B"/><ellipse cx="554" cy="239" rx="84" ry="15" fill="#899284" opacity=".62"/><path d="M500 194c7-21 18-32 39-36 20-4 49-1 64 8 13 7 20 17 25 30-8 14-33 20-68 20-35 0-53-7-60-22Z" fill="#64776A"/><ellipse cx="563" cy="195" rx="62" ry="12" fill="#9B9E8C" opacity=".6"/></g>
    <g className="hero-plant" stroke="url(#stem)" strokeWidth="4" strokeLinecap="round">
      <path d="M550 192c-3-39 1-80 28-126M556 148c-29-14-45-34-48-60 27 5 46 22 50 51m1-20c23-25 49-33 76-27-13 25-38 37-74 37m-29 50c-34-1-58-16-72-44 29-2 53 8 76 33m19-50c5-37 21-61 50-75 6 31-8 59-43 81" fill="url(#leaf)" stroke="none"/>
      <path d="M550 192c-3-39 1-80 28-126M556 148c-29-14-45-34-48-60m52-9c23-25 49-33 76-27m-105 83c-34-1-58-16-72-44m100 15c5-37 21-61 50-75"/>
    </g>
    <g fill="#A3E889" opacity=".9"><circle cx="93" cy="279" r="2"/><circle cx="142" cy="237" r="1.5"/><circle cx="212" cy="308" r="2"/><circle cx="396" cy="270" r="1.5"/><circle cx="630" cy="247" r="2"/><circle cx="668" cy="291" r="1.5"/></g>
    <g className="foreground-leaves" fill="url(#leaf)"><path d="M76 365c-9-60 8-103 49-128 9 50-5 89-49 128Z"/><path d="M82 364c26-54 61-79 104-77-22 44-56 70-104 77Z"/><path d="M649 369c-5-61 14-102 56-123 6 51-10 90-56 123Z"/><path d="M655 365c25-55 59-81 102-80-20 45-53 72-102 80Z"/></g>
  </svg>
}

function GardenArt() {
  return <div className="garden-art" aria-hidden="true"><div className="garden-glow"/><div className="garden-hill hill-back"/><div className="garden-hill hill-front"/><div className="garden-sprout"><span/><i/><b/></div><div className="firefly f1"/><div className="firefly f2"/><div className="firefly f3"/></div>
}

function ConsentDialog({ onClose }) {
  const closeButton = useRef(null)
  useEffect(() => {
    const previouslyFocused = document.activeElement
    closeButton.current?.focus()
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'Tab') {
        const controls = document.querySelectorAll('.consent-dialog button:not([disabled])')
        const first = controls[0]
        const last = controls[controls.length - 1]
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last?.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first?.focus()
        }
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      previouslyFocused?.focus?.()
    }
  }, [onClose])

  return <div className="modal-backdrop" role="presentation" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose() }}>
    <section className="consent-dialog" role="dialog" aria-modal="true" aria-labelledby="consent-title">
      <button ref={closeButton} className="modal-close" onClick={onClose} aria-label="Close camera information"><Icon name="close" size={18}/></button>
      <div className="camera-orb"><Icon name="camera" size={35}/><span className="orb-leaf"><Icon name="leaf" size={19}/></span></div>
      <span className="modal-kicker">YOUR CHOICE, ALWAYS</span>
      <h2 id="consent-title">Camera access</h2>
      <p>Camera sensing is not available yet. PulseGarden has not requested or accessed your camera.</p>
      <ul><li><i><Icon name="check" size={14}/></i> No camera access is active</li><li><i><Icon name="check" size={14}/></i> No wellness readings are available</li><li><i><Icon name="check" size={14}/></i> Your choice will always be yours</li></ul>
      <button className="modal-primary" onClick={onClose}>Understood</button>
      <div className="modal-privacy"><span>⬡</span> Sensing will be available after SDK integration</div>
    </section>
  </div>
}

function HomeView({ onNavigate, onOpenPrivacy, gardenOpened }) {
  return <>
    <section className="welcome-hero" aria-labelledby="welcome-title"><div className="hero-content"><div className="hero-kicker"><span/> A PERSONAL WELLNESS ECOSYSTEM</div><h1 id="welcome-title">Welcome to<br/><em>PulseGarden</em></h1><p>Your personal wellness ecosystem,<br/>in harmony with nature.</p><button className="hero-button" onClick={() => onNavigate('Wellness')}>Explore your space <span>→</span></button></div><BotanicalArt/><div className="hero-shade"/></section>
    <div className="dashboard-grid">
      <section className="panel wellness-panel"><div className="panel-heading"><div className="panel-icon heartbeat"><Icon name="heart" size={23}/></div><div><span className="panel-overline">YOUR WELLNESS</span><h2>Listen in, gently.</h2></div><span className="unavailable-tag"><i/> Not connected</span></div><p className="panel-description">Your personal wellness sensing will appear here when a supported sensor is connected.</p><div className="readings-empty"><div className="wave-placeholder" aria-hidden="true"/><div className="reading-label"><span>WELLNESS READINGS</span><strong>Unavailable</strong></div></div><button className="outline-button" onClick={onOpenPrivacy}>Camera &amp; Privacy <span>→</span></button><span className="data-note">Readings unavailable until sensor integration</span></section>
      <section className="panel garden-panel"><div className="garden-panel-top"><div className="panel-heading"><div className="panel-icon sprout-icon"><Icon name="sprout" size={25}/></div><div><span className="panel-overline">YOUR DIGITAL GARDEN</span><h2>A place to grow.</h2></div></div><span className="garden-status"><i/> READY</span></div><p className="panel-description">A small space for the rhythms you’ll notice over time.</p><GardenArt/><div className="garden-bottom"><span>{gardenOpened ? 'Your garden is ready when you are.' : 'Your garden is waiting to begin.'}</span><button className="garden-button" onClick={() => onNavigate('Garden')}>Open Garden <span>→</span></button></div></section>
      <section className="panel quick-panel"><div className="panel-heading"><div className="panel-icon bolt-icon"><Icon name="bolt" size={23}/></div><div><span className="panel-overline">A GENTLE START</span><h2>Quick actions</h2></div></div><p className="panel-description">Choose what feels right for you today.</p><div className="quick-actions"><button className="quick-action" onClick={onOpenPrivacy}><span><Icon name="camera" size={25}/></span><strong>Camera &amp;<br/>privacy</strong></button><button className="quick-action" onClick={() => onNavigate('Insights')}><span><Icon name="chart" size={25}/></span><strong>Wellness<br/>status</strong></button><button className="quick-action" onClick={() => onNavigate('Garden')}><span><Icon name="leaf" size={25}/></span><strong>Open<br/>garden</strong></button></div></section>
      <section className="quote-panel"><div className="quote-content"><span className="quote-mark">“</span><blockquote>A calmer mind<br/>creates a healthier you.</blockquote><cite>— PulseGarden</cite></div><div className="quote-hills"><span/><i/><b/></div></section>
    </div>
    <footer className="dashboard-footer"><span>GROW AT YOUR OWN PACE</span><span>Privacy first <b>·</b> Always your choice</span></footer>
  </>
}

const viewCopy = {
  Wellness: ['YOUR WELLNESS', 'Listen in, gently.', 'Your wellness space is ready for a supported sensor. Until the Presage SmartSpectra SDK is integrated, sensing and wellness values remain unavailable.'],
  Garden: ['YOUR DIGITAL GARDEN', 'A place to grow.', 'This is your quiet garden space. You can return whenever you like; wellness sensing is not connected, so no garden activity is based on readings.'],
  Insights: ['YOUR INSIGHTS', 'A clearer picture, in time.', 'Insights will be available after a supported sensing SDK is integrated. No wellness readings or trends are being collected right now.'],
  Settings: ['YOUR PREFERENCES', 'Your space, your way.', 'PulseGarden keeps sensing disconnected until you choose to use it. Camera access has not been requested, and this app does not currently store wellness data.'],
  About: ['ABOUT PULSEGARDEN', 'Breathe. Sense. Thrive.', 'PulseGarden is a personal wellness space designed around nature, gentle reflection, and your control over sensing.'],
}

function SectionView({ section, onHome, onOpenPrivacy, gardenOpened, setGardenOpened }) {
  const [eyebrow, title, description] = viewCopy[section]
  return <section className={'section-view section-' + section.toLowerCase()} aria-labelledby="section-title">
    <button className="back-home" onClick={onHome}><span aria-hidden="true">←</span> Back to Home</button>
    <div className="section-kicker"><span/>{eyebrow}</div><h1 id="section-title">{title}</h1><p className="section-intro">{description}</p>
    {section === 'Garden' && <div className="destination-card destination-garden"><GardenArt/><div className="destination-copy"><span className="panel-overline">A LIVING SPACE</span><h2>{gardenOpened ? 'Your garden is open.' : 'Your garden is waiting.'}</h2><p>Explore this calm space at your own pace. It grows through your choices, not invented health data.</p><button className="modal-primary garden-open-control" onClick={() => setGardenOpened((opened) => !opened)}>{gardenOpened ? 'Close garden view' : 'Open garden view'}</button></div></div>}
    {(section === 'Wellness' || section === 'Insights') && <div className="destination-card sensing-destination"><div className="destination-icon"><Icon name={section === 'Wellness' ? 'heart' : 'chart'} size={26}/></div><div><span className="panel-overline">SENSING STATUS</span><h2>Not connected</h2><p>Readings: <strong>Unavailable</strong></p><p className="destination-note">Values will remain unavailable until the real Presage SmartSpectra SDK is integrated.</p></div><button className="outline-button" onClick={onOpenPrivacy}>Camera &amp; Privacy <span>→</span></button></div>}
    {section === 'Settings' && <div className="destination-card settings-destination"><div className="settings-row"><div><strong>Camera sensing</strong><span>Not available yet. No camera permission has been requested.</span></div><span className="setting-state">OFF</span></div><div className="settings-row"><div><strong>Wellness values</strong><span>Values remain unavailable until SDK integration.</span></div><span className="setting-state">UNAVAILABLE</span></div><button className="outline-button" onClick={onOpenPrivacy}>Review privacy information <span>→</span></button></div>}
    {section === 'About' && <div className="destination-card about-destination"><div className="about-mark"><Icon name="leaf" size={32}/></div><div><span className="panel-overline">BUILT AROUND YOUR CHOICE</span><h2>A softer kind of self-care.</h2><p>PulseGarden’s sensing features are not connected yet. Camera access remains inactive and all physiological readings are unavailable.</p></div></div>}
  </section>
}

function App() {
  const [active, setActive] = useState('Home')
  const [showConsent, setShowConsent] = useState(true)
  const [gardenOpened, setGardenOpened] = useState(false)
  const openConsent = () => setShowConsent(true)
  const navigate = (item) => {
    setActive(item)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
  const navTo = (event, item) => {
    event.preventDefault()
    navigate(item)
  }

  return <main className="app-shell">
    <aside className="sidebar">
      <a className="brand" href="#home" onClick={(event) => navTo(event, 'Home')}><span className="brand-mark"><Icon name="leaf" size={21}/></span><span><strong>PulseGarden</strong><small>Breathe · Sense · Thrive</small></span></a>
      <nav className="side-nav" aria-label="Main navigation">{navigation.map(([label, icon]) => <a key={label} href={'#' + label.toLowerCase()} onClick={(event) => navTo(event, label)} className={'nav-link ' + (active === label ? 'active' : '')} aria-current={active === label ? 'page' : undefined}><Icon name={icon} size={20}/><span>{label}</span></a>)}</nav>
      <div className="side-spacer"/><div className="sidebar-plant" aria-hidden="true"><span className="side-leaf leaf-a"/><span className="side-leaf leaf-b"/><span className="side-leaf leaf-c"/><span className="side-stem"/></div>
      <button className="sensing-mini" onClick={() => navigate('Wellness')}><span className="mini-icon"><Icon name="camera" size={21}/></span><span><strong>Sensing</strong><small>Not connected</small></span><i/></button><div className="sidebar-footer">A QUIETER KIND OF SELF-CARE</div>
    </aside>
    <section className="main-area">
      <header className="topbar"><div className="mobile-brand"><span className="brand-mark"><Icon name="leaf" size={18}/></span>PulseGarden</div><div className="topbar-spacer"/><div className="date-chip"><span className="calendar-glyph">◷</span><span>Find your moment</span><i/></div><button className="profile-button" aria-label="Open About page" onClick={() => navigate('About')}>P</button></header>
      <div className="dashboard">{active === 'Home' ? <HomeView onNavigate={navigate} onOpenPrivacy={openConsent} gardenOpened={gardenOpened}/> : <SectionView section={active} onHome={() => navigate('Home')} onOpenPrivacy={openConsent} gardenOpened={gardenOpened} setGardenOpened={setGardenOpened}/>}</div>
    </section>
    {showConsent && <ConsentDialog onClose={() => setShowConsent(false)}/>}
  </main>
}

export default App
