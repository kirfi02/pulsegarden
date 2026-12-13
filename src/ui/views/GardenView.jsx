import { GardenArt } from '../components/BotanicalArt.jsx'
import ViewPage from '../components/ViewPage.jsx'

export default function GardenView({ onHome, gardenOpened, setGardenOpened }) {
  return <ViewPage
    section="Garden"
    eyebrow="YOUR DIGITAL GARDEN"
    title="A place to grow."
    description="This is your quiet garden space. You can return whenever you like; wellness sensing is not connected, so no garden activity is based on readings."
    onHome={onHome}
  >
    <div className="destination-card destination-garden">
      <GardenArt/>
      <div className="destination-copy">
        <span className="panel-overline">A LIVING SPACE</span>
        <h2>{gardenOpened ? 'Your garden is open.' : 'Your garden is waiting.'}</h2>
        <p>Explore this calm space at your own pace. It grows through your choices, not invented health data.</p>
        <button className="modal-primary garden-open-control" onClick={() => setGardenOpened((opened) => !opened)}>{gardenOpened ? 'Close garden view' : 'Open garden view'}</button>
      </div>
    </div>
  </ViewPage>
}
