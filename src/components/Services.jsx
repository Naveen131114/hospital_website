import { services } from '../data/hospital.js'
import { reducedMotion } from '../hooks.js'
import { Heading, Reveal } from './ui.jsx'

function tilt(e) {
  if (e.pointerType !== 'mouse' || reducedMotion()) return
  const box = e.currentTarget.getBoundingClientRect()
  const x = (e.clientX - box.left) / box.width - 0.5
  const y = (e.clientY - box.top) / box.height - 0.5
  e.currentTarget.style.transform = `perspective(700px) rotateX(${-y * 10}deg) rotateY(${x * 10}deg) translateY(-6px)`
}
// General patient information shown under each service
const details = {
  'Laparoscopic Surgery': 'Also called keyhole surgery, it uses small cuts. The doctor will advise whether it suits you.',
  'Laboratory': 'Ask your doctor whether you need to fast before a blood test.',
  'ECG': 'A quick, painless recording of the electrical activity of the heart.',
  'Scan': 'Bring earlier reports and your prescription when you come for a scan.',
  'Dental Care': 'Visit for tooth pain, gum problems or a routine check.',
  'Physiotherapy': 'Guided exercise and treatment to help you move comfortably again.',
  'Emergency Care': 'Call ahead if you can, so the team knows you are coming.',
  'Maternity Care': 'Bring your antenatal records to every visit and at delivery.',
}

const reset = (e) => { e.currentTarget.style.transform = '' }

export default function Services() {
  return (
    <section id="services" className="bg-mist py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Heading title="Our services" text="Choose a service to request an appointment for it." />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map(([name, text, Icon], i) => (
            <Reveal key={name} from="zoom" delay={(i % 4) * 110}>
              <a href="#appointment" onClick={() => window.dispatchEvent(new CustomEvent('pick-service', { detail: name }))}
                onPointerMove={tilt} onPointerLeave={reset}
                className="group block h-full rounded-3xl bg-white p-7 transition duration-200 hover:bg-marine hover:text-white hover:shadow-2xl">
                <span className="grid size-16 place-items-center rounded-2xl bg-mist text-teal transition duration-500 group-hover:rotate-[360deg] group-hover:bg-marigold group-hover:text-marine"><Icon size={30} /></span>
                <h3 className="mt-6 text-xl font-bold">{name}</h3>
                <p className="mt-2 text-marine/70 group-hover:text-white/80">{text}</p>
                <p className="mt-3 border-t border-marine/10 pt-3 text-sm text-marine/70 group-hover:border-white/20 group-hover:text-white/80">{details[name]}</p>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
