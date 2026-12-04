import { Stethoscope } from 'lucide-react'
import { hospital } from '../data/hospital.js'
import { useInView } from '../hooks.js'
import { Reveal, Words } from './ui.jsx'

export default function Doctor() {
  const { name, role, message } = hospital.doctor
  const [ref, inView] = useInView(0.3)
  return (
    <section id="doctor" className="bg-teal py-20 text-white lg:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 md:grid-cols-[auto_1fr]">
        <Reveal from="zoom" className="mx-auto">
          <div className="float grid size-52 place-items-center rounded-full border-2 border-dashed border-white/50 lg:size-64">
            <div className="grid size-40 place-items-center rounded-full bg-white text-teal lg:size-52"><Stethoscope size={72} strokeWidth={1.4} /></div>
          </div>
        </Reveal>
        <figure ref={ref} className={inView ? 'is-visible' : ''}>
          <blockquote className="font-display text-2xl font-medium leading-snug sm:text-3xl lg:text-4xl">
            <Words text={`“${message}”`} />
          </blockquote>
          <figcaption className="mt-8 border-l-4 border-marigold pl-4">
            <span className="block text-xl font-bold">{name}</span>
            <span className="text-white/90">{role}</span>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
