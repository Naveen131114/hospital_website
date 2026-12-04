import { useEffect, useState } from 'react'
import { ArrowUp, MessageCircle, Phone } from 'lucide-react'
import { hospital, links } from './data/hospital.js'
import CursorBubble from './components/CursorBubble.jsx'
import Faq from './components/Faq.jsx'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Stats from './components/Stats.jsx'
import About from './components/About.jsx'
import Services from './components/Services.jsx'
import Doctor from './components/Doctor.jsx'
import Gallery from './components/Gallery.jsx'
import Appointment from './components/Appointment.jsx'
import Footer from './components/Footer.jsx'

const round = 'grid size-12 place-items-center rounded-full text-white shadow-lg transition hover:scale-110'

function FloatingActions() {
  const [showTop, setShowTop] = useState(false)
  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col gap-3">
      {showTop && <button onClick={() => window.scrollTo({ top: 0 })} aria-label="Back to top" className={`${round} bg-marine`}><ArrowUp /></button>}
      <a href={links.whatsapp()} target="_blank" rel="noreferrer" aria-label={`WhatsApp ${hospital.name}`} className={`${round} bg-[#128c4a]`}><MessageCircle /></a>
      <a href={links.tel} aria-label={`Call ${hospital.name}`} className={`${round} pulse-ring bg-coral`}><Phone /></a>
    </div>
  )
}

export default function App() {
  return (
    <>
      <CursorBubble />
      <Header />
      <main>
        <Hero />
        <Stats />
        <About />
        <Services />
        <Doctor />
        <Gallery />
        <Appointment />
        <Faq />
      </main>
      <Footer />
      <FloatingActions />
    </>
  )
}
