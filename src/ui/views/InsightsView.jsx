import SensingStatusCard from '../components/SensingStatusCard.jsx'
import ViewPage from '../components/ViewPage.jsx'

export default function InsightsView({ onHome, onOpenPrivacy }) {
  return <ViewPage
    section="Insights"
    eyebrow="YOUR INSIGHTS"
    title="A clearer picture, in time."
    description="Insights will be available after a supported sensing SDK is integrated. No wellness readings or trends are being collected right now."
    onHome={onHome}
  >
    <SensingStatusCard icon="chart" onOpenPrivacy={onOpenPrivacy}/>
  </ViewPage>
}
