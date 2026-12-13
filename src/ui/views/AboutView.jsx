import Icon from '../components/Icon.jsx'
import ViewPage from '../components/ViewPage.jsx'

export default function AboutView({ onHome }) {
  return <ViewPage
    section="About"
    eyebrow="ABOUT PULSEGARDEN"
    title="Breathe. Sense. Thrive."
    description="PulseGarden is a personal wellness space designed around nature, gentle reflection, and your control over sensing."
    onHome={onHome}
  >
    <div className="destination-card about-destination">
      <div className="about-mark"><Icon name="leaf" size={32}/></div>
      <div><span className="panel-overline">BUILT AROUND YOUR CHOICE</span><h2>A softer kind of self-care.</h2><p>PulseGarden’s sensing features are not connected yet. Camera access remains inactive and all physiological readings are unavailable.</p></div>
    </div>
  </ViewPage>
}
