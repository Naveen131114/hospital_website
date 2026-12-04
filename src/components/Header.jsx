import { useEffect, useState } from 'react'
import { Clock, Mail, MapPin, Menu, Phone, X } from 'lucide-react'
import { hospital, links, nav } from '../data/hospital.js'

export default function Header() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      setProgress(max > 0 ? window.scrollY / max : 0)
      let current = 'home'
      for (const [id] of nav) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.4) current = id
      }
      setActive(max - window.scrollY < 4 ? 'contact' : current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <div className="hidden bg-marine text-sm text-white md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2">
          <span className="flex items-center gap-2"><MapPin size={15} /> {hospital.address.join(' ')}</span>
          <span className="flex items-center gap-6">
            <span className="flex items-center gap-2"><Clock size={15} /> Emergency care 24/7</span>
            <a href={links.mail} className="hidden items-center gap-2 lg:flex"><Mail size={15} /> {hospital.contacts.email}</a>
          </span>
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b border-marine/10 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
          <a href="#home" className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-xl bg-teal text-2xl font-bold text-white" aria-hidden="true">+</span>
            <span className="font-display text-lg font-bold leading-tight sm:text-xl">{hospital.name}</span>
          </a>

          <nav className="hidden gap-4 lg:flex xl:gap-7" aria-label="Main">
            {nav.map(([id, label]) => (
              <a key={id} href={`#${id}`} className={`border-b-2 py-1 font-medium transition-colors ${active === id ? 'border-teal text-teal' : 'border-transparent hover:text-teal'}`}>{label}</a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a href={links.tel} className="pulse-ring hidden items-center gap-2 rounded-full bg-coral px-5 py-2.5 font-semibold text-white sm:flex lg:px-4 xl:px-5"><Phone size={17} /> {hospital.contacts.phone}</a>
            <button className="grid size-11 place-items-center rounded-lg border border-marine/20 lg:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'}>
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {open && (
          <nav className="border-t border-marine/10 bg-white px-4 py-2 lg:hidden" aria-label="Mobile">
            {nav.map(([id, label]) => (
              <a key={id} href={`#${id}`} onClick={() => setOpen(false)} className={`block rounded-lg px-3 py-3 font-medium ${active === id ? 'bg-mist text-teal' : ''}`}>{label}</a>
            ))}
          </nav>
        )}
        <div className="absolute bottom-0 left-0 h-0.5 w-full origin-left bg-marigold" style={{ transform: `scaleX(${progress})` }} />
      </header>
    </>
  )
}
