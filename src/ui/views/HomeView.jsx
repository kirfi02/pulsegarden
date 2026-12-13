import Icon from '../components/Icon.jsx'
import { BotanicalArt, GardenArt } from '../components/BotanicalArt.jsx'

export default function HomeView({ onNavigate, onOpenPrivacy, gardenOpened }) {
  return <>
    <section className="welcome-hero" aria-labelledby="welcome-title">
      <div className="hero-content">
        <div className="hero-kicker"><span/> A PERSONAL WELLNESS ECOSYSTEM</div>
        <h1 id="welcome-title">Welcome to<br/><em>PulseGarden</em></h1>
        <p>Your personal wellness ecosystem,<br/>in harmony with nature.</p>
        <button className="hero-button" onClick={() => onNavigate('Wellness')}>Explore your space <span>→</span></button>
      </div>
      <BotanicalArt/>
      <div className="hero-shade"/>
    </section>
    <div className="dashboard-grid">
      <section className="panel wellness-panel">
        <div className="panel-heading">
          <div className="panel-icon heartbeat"><Icon name="heart" size={23}/></div>
          <div><span className="panel-overline">YOUR WELLNESS</span><h2>Listen in, gently.</h2></div>
          <span className="unavailable-tag"><i/> Not connected</span>
        </div>
        <p className="panel-description">Your personal wellness sensing will appear here when a supported sensor is connected.</p>
        <div className="readings-empty"><div className="wave-placeholder" aria-hidden="true"/><div className="reading-label"><span>WELLNESS READINGS</span><strong>Unavailable</strong></div></div>
        <button className="outline-button" onClick={onOpenPrivacy}>Camera &amp; Privacy <span>→</span></button>
        <span className="data-note">Readings unavailable until sensor integration</span>
      </section>
      <section className="panel garden-panel">
        <div className="garden-panel-top">
          <div className="panel-heading"><div className="panel-icon sprout-icon"><Icon name="sprout" size={25}/></div><div><span className="panel-overline">YOUR DIGITAL GARDEN</span><h2>A place to grow.</h2></div></div>
          <span className="garden-status"><i/> READY</span>
        </div>
        <p className="panel-description">A small space for the rhythms you’ll notice over time.</p>
        <GardenArt/>
        <div className="garden-bottom"><span>{gardenOpened ? 'Your garden is ready when you are.' : 'Your garden is waiting to begin.'}</span><button className="garden-button" onClick={() => onNavigate('Garden')}>Open Garden <span>→</span></button></div>
      </section>
      <section className="panel quick-panel">
        <div className="panel-heading"><div className="panel-icon bolt-icon"><Icon name="bolt" size={23}/></div><div><span className="panel-overline">A GENTLE START</span><h2>Quick actions</h2></div></div>
        <p className="panel-description">Choose what feels right for you today.</p>
        <div className="quick-actions">
          <button className="quick-action" onClick={onOpenPrivacy}><span><Icon name="camera" size={25}/></span><strong>Camera &amp;<br/>privacy</strong></button>
          <button className="quick-action" onClick={() => onNavigate('Insights')}><span><Icon name="chart" size={25}/></span><strong>Wellness<br/>status</strong></button>
          <button className="quick-action" onClick={() => onNavigate('Garden')}><span><Icon name="leaf" size={25}/></span><strong>Open<br/>garden</strong></button>
        </div>
      </section>
      <section className="quote-panel">
        <div className="quote-content"><span className="quote-mark">“</span><blockquote>A calmer mind<br/>creates a healthier you.</blockquote><cite>— PulseGarden</cite></div>
        <div className="quote-hills"><span/><i/><b/></div>
      </section>
    </div>
    <footer className="dashboard-footer"><span>GROW AT YOUR OWN PACE</span><span>Privacy first <b>·</b> Always your choice</span></footer>
  </>
}
