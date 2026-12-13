import Icon from '../components/Icon.jsx'

const navigation = [
  ['Home', 'home'],
  ['Wellness', 'heart'],
  ['Garden', 'leaf'],
  ['Insights', 'chart'],
  ['Settings', 'gear'],
  ['About', 'info'],
]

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
