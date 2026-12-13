const navigation = [
  ['Home', 'home'],
  ['Wellness', 'heart'],
  ['Garden', 'leaf'],
  ['Insights', 'chart'],
  ['Settings', 'gear'],
  ['About', 'info'],
]

export function Icon({ name, size = 20 }) {
  const paths = {
    home: <path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z" />,
    heart: <path d="M20.8 8.8c0 5.1-8.8 11-8.8 11s-8.8-5.9-8.8-11A4.8 4.8 0 0 1 12 6.2a4.8 4.8 0 0 1 8.8 2.6Z" />,
    leaf: <><path d="M20.5 3.5C10 3.2 4 8 4 14.5a6 6 0 0 0 6.1 6c6.5 0 10.6-6.2 10.4-17Z" /><path d="M3 21c3.1-4.4 6.6-7.6 11.8-11" /></>,
    chart: <path d="M4 20V11M10 20V5M16 20v-7M22 20V8" />,
    gear: <><circle cx="12" cy="12" r="3" /><path d="m19.4 15 .1.1 1.4 1.1-1.4 2.4-1.7-.6a8 8 0 0 1-1.8 1l-.3 1.8h-2.8l-.3-1.8a8 8 0 0 1-1.8-1l-1.7.6-1.4-2.4 1.4-1.1a7 7 0 0 1 0-2l-1.4-1.1 1.4-2.4 1.7.6a8 8 0 0 1 1.8-1l.3-1.8h2.8l.3 1.8a8 8 0 0 1 1.8 1l1.7-.6 1.4 2.4-1.4 1.1a7 7 0 0 1 0 2Z" transform="translate(-1 -1)" /></>,
    info: <><circle cx="12" cy="12" r="9" /><path d="M12 11v5m0-8h.01" /></>,
    camera: <><path d="M4 7h3l1.5-2h7L17 7h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1Z" /><circle cx="12" cy="13" r="3.5" /></>,
    sprout: <path d="M12 21v-9m0 4c-5.5 0-8-3-8-8 5 0 8 2 8 7m0-1c0-5 2.5-8 8-8 0 5.5-2.5 8-8 8" />,
    bolt: <path d="m13 2-9 12h7l-1 8 10-13h-7z" />,
    close: <path d="m6 6 12 12M18 6 6 18" />,
    check: <path d="m5 12 4 4L19 6" />,
  }

  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>
}

export default function Sidebar({ activeView, onNavigate }) {
  const handleNavigate = (event, view) => {
    event.preventDefault()
    onNavigate(view)
  }

  return <aside className="sidebar">
    <a className="brand" href="#home" onClick={(event) => handleNavigate(event, 'Home')}>
      <span className="brand-mark"><Icon name="leaf" size={21} /></span>
      <span><strong>PulseGarden</strong><small>Breathe · Sense · Thrive</small></span>
    </a>
    <nav className="side-nav" aria-label="Main navigation">
      {navigation.map(([label, icon]) => <a
        key={label}
        href={'#' + label.toLowerCase()}
        onClick={(event) => handleNavigate(event, label)}
        className={'nav-link ' + (activeView === label ? 'active' : '')}
        aria-current={activeView === label ? 'page' : undefined}
      >
        <Icon name={icon} size={20} /><span>{label}</span>
      </a>)}
    </nav>
    <div className="side-spacer" />
    <div className="sidebar-plant" aria-hidden="true">
      <span className="side-leaf leaf-a" /><span className="side-leaf leaf-b" /><span className="side-leaf leaf-c" /><span className="side-stem" />
    </div>
    <button className="sensing-mini" onClick={() => onNavigate('Wellness')}>
      <span className="mini-icon"><Icon name="camera" size={21} /></span>
      <span><strong>Sensing</strong><small>Not connected</small></span><i />
    </button>
    <div className="sidebar-footer">A QUIETER KIND OF SELF-CARE</div>
  </aside>
}
