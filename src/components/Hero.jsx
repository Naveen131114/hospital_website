import { useEffect, useState } from 'react'
import { Baby, CalendarCheck, HeartPulse, Phone, Syringe, FlaskConical } from 'lucide-react'
import { hospital, links } from '../data/hospital.js'
import { Reveal, Words } from './ui.jsx'
import DoctorCutout from './Doctors.jsx'

const highlights = [
  [Syringe, 'Emergency care', 'Treatment available around the clock.'],
  [Baby, 'Maternity care', 'Maternity and delivery services, 24/7.'],
  [FlaskConical, 'Diagnostics', 'Laboratory, ECG and scan facilities.'],
]

export default function Hero() {
  const [ready, setReady] = useState(false)
  useEffect(() => { const t = setTimeout(() => setReady(true), 100); return () => clearTimeout(t) }, [])
  const sentences = hospital.tagline.split('. ').map(s => s.replace(/\.$/, '') + '.')

  const parallax = (e) => {
    const box = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mx', ((e.clientX - box.left) / box.width - 0.5).toFixed(3))
    e.currentTarget.style.setProperty('--my', ((e.clientY - box.top) / box.height - 0.5).toFixed(3))
  }
  const shift = (n) => ({ transform: `translate(calc(var(--mx, 0) * ${n}px), calc(var(--my, 0) * ${n}px))`, transition: 'transform .3s ease-out' })

  return (
    <section id="home" onPointerMove={parallax} className="relative overflow-hidden bg-mist">
      <svg className="ecg pointer-events-none absolute bottom-24 left-0 h-32 w-full text-teal/40" viewBox="0 0 1200 120" preserveAspectRatio="none" aria-hidden="true">
        <path pathLength="1" fill="none" stroke="currentColor" strokeWidth="3" d="M0 70H260l20-18 20 18h50l15 25 25-90 25 100 15-35h60l30-25 30 25H820l15 22 25-82 25 95 15-35H1200" />
      </svg>

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pb-32 pt-12 sm:px-6 lg:grid-cols-[1.15fr_1fr] lg:pt-20">
        <div className={ready ? 'is-visible' : ''}>
          <h1 className="text-4xl font-bold leading-[1.08] sm:text-6xl lg:text-5xl xl:text-6xl">
            {sentences.map((s, i) => <span key={s} className="block"><Words text={s} delay={i * 280} /></span>)}
          </h1>
          <p className="mt-6 max-w-xl text-lg text-marine/75">{hospital.name} in Mettupatti, Dindigul offers emergency, maternity, surgical and diagnostic care for you and your family.</p>
          <div className="mt-8 flex flex-col gap-3 whitespace-nowrap sm:flex-row sm:flex-wrap">
            <a href="#appointment" className="flex items-center justify-center gap-2 rounded-full bg-marine px-7 py-3.5 font-semibold text-white transition hover:-translate-y-0.5 hover:bg-teal"><CalendarCheck size={19} /> Request an appointment</a>
            <a href={links.tel} className="flex items-center justify-center gap-2 rounded-full border-2 border-marine px-7 py-3.5 font-semibold transition hover:bg-marine hover:text-white"><Phone size={19} /> Call the hospital</a>
          </div>
        </div>

        <div className="relative mx-auto aspect-[1/1.05] w-full max-w-lg self-end">
          <div className="arch absolute inset-x-[8%] bottom-0 top-[4%] bg-gradient-to-b from-aqua to-teal" style={shift(-14)} />
          <div className="arch absolute inset-x-[3%] bottom-0 top-0 border-2 border-dashed border-teal/40" style={shift(-28)} />
          <div className="absolute inset-0 overflow-hidden rounded-b-[2rem]">
            <div className="rise absolute bottom-0 right-[4%] h-[88%] w-[56%]" style={{ animationDelay: '.45s' }}>
              <DoctorCutout file="doctor-male.png" className="h-full w-full object-bottom" />
            </div>
            <div className="rise absolute bottom-0 left-[6%] h-[82%] w-[56%]" style={{ animationDelay: '.2s' }}>
              <DoctorCutout female file="doctor-female.png" className="h-full w-full drop-shadow-xl" />
            </div>
          </div>
          <div className="absolute -left-1 top-[6%] sm:-left-6" style={shift(30)}>
            <div className="float flex items-center gap-3 rounded-2xl bg-white p-3 pr-5 shadow-xl">
              <span className="grid size-11 place-items-center rounded-full bg-coral text-white"><HeartPulse /></span>
              <span className="text-sm font-semibold leading-tight">24/7<br />Emergency</span>
            </div>
          </div>
          <div className="absolute -right-1 bottom-12 sm:-right-4" style={shift(-30)}>
            <div className="float-late rounded-2xl bg-marine px-5 py-3 text-white shadow-xl">
              <span className="block font-display text-3xl font-bold">1975</span>
              <span className="text-sm text-aqua">Serving since</span>
            </div>
          </div>
          <p className="absolute -bottom-7 right-2 text-xs text-marine/70">Illustrative image, not hospital staff</p>
        </div>
      </div>

      <div className="relative mx-auto -mt-16 grid max-w-7xl gap-4 px-4 pb-6 sm:px-6 md:grid-cols-3">
        {highlights.map(([Icon, title, text], i) => (
          <Reveal key={title} delay={i * 150}>
            <div className="flex h-full gap-4 rounded-2xl bg-white p-6 shadow-lg shadow-marine/10">
              <Icon className="shrink-0 text-teal" size={34} />
              <div><h3 className="text-xl font-bold">{title}</h3><p className="mt-1 text-marine/70">{text}</p></div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
