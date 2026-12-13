import ViewPage from '../components/ViewPage.jsx'

export default function SettingsView({ onHome, onOpenPrivacy }) {
  return <ViewPage
    section="Settings"
    eyebrow="YOUR PREFERENCES"
    title="Your space, your way."
    description="PulseGarden keeps sensing disconnected until you choose to use it. Camera access has not been requested, and this app does not currently store wellness data."
    onHome={onHome}
  >
    <div className="destination-card settings-destination">
      <div className="settings-row"><div><strong>Camera sensing</strong><span>Not available yet. No camera permission has been requested.</span></div><span className="setting-state">OFF</span></div>
      <div className="settings-row"><div><strong>Wellness values</strong><span>Values remain unavailable until SDK integration.</span></div><span className="setting-state">UNAVAILABLE</span></div>
      <button className="outline-button" onClick={onOpenPrivacy}>Review privacy information <span>→</span></button>
    </div>
  </ViewPage>
}
