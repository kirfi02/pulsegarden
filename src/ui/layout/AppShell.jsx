import Sidebar from './Sidebar.jsx'
import Icon from '../components/Icon.jsx'

export default function AppShell({ activeView, onNavigate, overlay, children }) {
  return <main className="app-shell">
    <Sidebar activeView={activeView} onNavigate={onNavigate} />
    <section className="main-area">
      <header className="topbar">
        <div className="mobile-brand"><span className="brand-mark"><Icon name="leaf" size={18} /></span>PulseGarden</div>
        <div className="topbar-spacer" />
        <div className="date-chip"><span className="calendar-glyph">◷</span><span>Find your moment</span><i /></div>
        <button className="profile-button" aria-label="Open About page" onClick={() => onNavigate('About')}>P</button>
      </header>
      <div className="dashboard">{children}</div>
    </section>
    {overlay}
  </main>
}
