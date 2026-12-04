import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { hospital, links, nav } from '../data/hospital.js'
import { Heading, Reveal } from './ui.jsx'

const cards = [
  [Phone, 'Call', hospital.contacts.phone, links.tel],
  [MessageCircle, 'WhatsApp', hospital.contacts.whatsapp, links.whatsapp()],
  [Mail, 'Email', hospital.contacts.email, links.mail],
  [MapPin, 'Directions', hospital.address.join(' '), hospital.contacts.mapUrl],
]

export default function Footer() {
  return (
    <>
      <section id="contact" className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Heading title="Visit or contact us" />
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {cards.map(([Icon, title, value, href], i) => (
                <Reveal key={title} delay={i * 100}>
                  <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer"
                    className="block h-full rounded-3xl bg-mist p-6 transition hover:-translate-y-1 hover:bg-aqua/40">
                    <Icon className="text-teal" size={30} />
                    <h3 className="mt-4 text-lg font-bold">{title}</h3>
                    <p className="mt-1 break-words text-marine/75">{value}</p>
                  </a>
                </Reveal>
              ))}
            </div>
            <Reveal from="right">
              <iframe title="Map to Fatima Hospital" src={links.mapEmbed} loading="lazy" className="h-full min-h-80 w-full rounded-3xl border-0 bg-mist" />
            </Reveal>
          </div>
        </div>
      </section>

      <footer className="bg-marine pb-28 pt-14 text-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 md:grid-cols-3">
          <div><p className="font-display text-2xl font-bold">{hospital.name}</p><p className="mt-3 text-aqua">{hospital.tagline}</p></div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-2">{nav.map(([id, l]) => <a key={id} href={`#${id}`} className="hover:text-aqua">{l}</a>)}</nav>
          <address className="not-italic text-white/80">{hospital.address.map(line => <span key={line} className="block">{line}</span>)}</address>
        </div>
        <p className="mx-auto mt-10 max-w-7xl px-4 text-sm text-white/60 sm:px-6">© {new Date().getFullYear()} {hospital.name}</p>
      </footer>
    </>
  )
}
