import { services } from '../data/hospital.js'
import { useCountUp, useInView } from '../hooks.js'

// Every figure comes from the hospital data. Add patient or bed numbers here once confirmed.
const stats = [
  { value: new Date().getFullYear() - 1975, label: 'Years since 1975' },
  { value: services.length, label: 'Key services' },
  { value: 24, label: 'Hours a day for emergencies' },
  { value: 7, label: 'Days a week for maternity care' },
]

function Stat({ value, label, start }) {
  const count = useCountUp(value, start)
  return (
    <div className="border-l-4 border-marigold pl-4">
      <dd className="font-display text-5xl font-bold tabular-nums sm:text-6xl">{count}</dd>
      <dt className="mt-2 text-white/80">{label}</dt>
    </div>
  )
}

export default function Stats() {
  const [ref, inView] = useInView(0.4)
  return (
    <section ref={ref} aria-label="Hospital in numbers" className="bg-marine py-16 text-white">
      <dl className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-4 sm:px-6 lg:grid-cols-4">
        {stats.map(s => <Stat key={s.label} {...s} start={inView} />)}
      </dl>
    </section>
  )
}
