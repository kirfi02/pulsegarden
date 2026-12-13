import { useEffect, useRef, useState } from 'react'
import AppShell from './layout/AppShell.jsx'
import Icon from './components/Icon.jsx'
import AboutView from './views/AboutView.jsx'
import GardenView from './views/GardenView.jsx'
import HomeView from './views/HomeView.jsx'
import InsightsView from './views/InsightsView.jsx'
import SettingsView from './views/SettingsView.jsx'
import WellnessView from './views/WellnessView.jsx'

const views = {
  Home: HomeView,
  Wellness: WellnessView,
  Garden: GardenView,
  Insights: InsightsView,
  Settings: SettingsView,
  About: AboutView,
}

function ConsentDialog({ onClose }) {
  const closeButton = useRef(null)
  useEffect(() => {
    const previouslyFocused = document.activeElement
    closeButton.current?.focus()
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'Tab') {
        const controls = document.querySelectorAll('.consent-dialog button:not([disabled])')
        const first = controls[0]
        const last = controls[controls.length - 1]
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last?.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first?.focus()
        }
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      previouslyFocused?.focus?.()
    }
  }, [onClose])

  return <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}>
    <section className="consent-dialog" role="dialog" aria-modal="true" aria-labelledby="consent-title">
      <button ref={closeButton} className="modal-close" onClick={onClose} aria-label="Close camera information"><Icon name="close" size={18}/></button>
      <div className="camera-orb"><Icon name="camera" size={35}/><span className="orb-leaf"><Icon name="leaf" size={19}/></span></div>
      <span className="modal-kicker">YOUR CHOICE, ALWAYS</span>
      <h2 id="consent-title">Camera access</h2>
      <p>Camera sensing is not available yet. PulseGarden has not requested or accessed your camera.</p>
      <ul><li><i><Icon name="check" size={14}/></i> No camera access is active</li><li><i><Icon name="check" size={14}/></i> No wellness readings are available</li><li><i><Icon name="check" size={14}/></i> Your choice will always be yours</li></ul>
      <button className="modal-primary" onClick={onClose}>Understood</button>
      <div className="modal-privacy"><span>⬡</span> Sensing will be available after SDK integration</div>
    </section>
  </div>
}

export default function App() {
  const [active, setActive] = useState('Home')
  const [showConsent, setShowConsent] = useState(true)
  const [gardenOpened, setGardenOpened] = useState(false)
  const openConsent = () => setShowConsent(true)
  const navigate = (view) => {
    setActive(view)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const ActiveView = views[active] || HomeView
  const viewProps = {
    onNavigate: navigate,
    onHome: () => navigate('Home'),
    onOpenPrivacy: openConsent,
    gardenOpened,
    setGardenOpened,
  }

  return <AppShell
    activeView={active}
    onNavigate={navigate}
    overlay={showConsent && <ConsentDialog onClose={() => setShowConsent(false)} />}
  >
    <ActiveView {...viewProps} />
  </AppShell>
}
