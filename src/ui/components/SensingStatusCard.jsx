import Icon from './Icon.jsx'

export default function SensingStatusCard({ icon, onOpenPrivacy }) {
  return <div className="destination-card sensing-destination">
    <div className="destination-icon"><Icon name={icon} size={26} /></div>
    <div>
      <span className="panel-overline">SENSING STATUS</span>
      <h2>Not connected</h2>
      <p>Readings: <strong>Unavailable</strong></p>
      <p className="destination-note">Values will remain unavailable until the real Presage SmartSpectra SDK is integrated.</p>
    </div>
    <button className="outline-button" onClick={onOpenPrivacy}>Camera &amp; Privacy <span>→</span></button>
  </div>
}
