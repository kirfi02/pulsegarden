import SensingStatusCard from '../components/SensingStatusCard.jsx'
import ViewPage from '../components/ViewPage.jsx'

export default function WellnessView({ onHome, onOpenPrivacy }) {
  return <ViewPage
    section="Wellness"
    eyebrow="YOUR WELLNESS"
    title="Listen in, gently."
    description="Your wellness space is ready for a supported sensor. Until the Presage SmartSpectra SDK is integrated, sensing and wellness values remain unavailable."
    onHome={onHome}
  >
    <SensingStatusCard icon="heart" onOpenPrivacy={onOpenPrivacy}/>
  </ViewPage>
}
