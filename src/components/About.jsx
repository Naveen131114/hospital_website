import { gallery, hospital } from '../data/hospital.js'
import { Heading, Photo, Reveal } from './ui.jsx'

const steps = [
  ['Contact us', 'Call, send a WhatsApp message or walk in.'],
  ['Meet the doctor', 'Talk through your symptoms and concerns.'],
  ['Tests if needed', 'Laboratory, ECG and scan facilities are on site.'],
  ['Treatment and recovery', 'Care continues, including physiotherapy support.'],
]

export default function About() {
  return (
    <section id="about" className="py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2">
        <Reveal from="left" className="relative pb-16 pr-12">
          <div className="aspect-[4/3] overflow-hidden rounded-3xl"><Photo {...gallery[2]} className="h-full w-full transition duration-700 hover:scale-110" /></div>
          <div className="float absolute bottom-0 right-0 aspect-square w-2/5 overflow-hidden rounded-full border-8 border-white shadow-xl"><Photo {...gallery[1]} className="h-full w-full" /></div>
        </Reveal>
        <div>
          <Heading title="Caring for Dindigul since 1975" />
          <Reveal from="right">
            <p className="-mt-6 text-lg text-marine/75">{hospital.name} brings consultation, testing, surgery, maternity and recovery services together in Mettupatti, so families can get care close to home.</p>
          </Reveal>
          <Reveal from="right">
            <p className="mt-4 text-lg text-marine/75">Emergency treatment and maternity services are available day and night. Laboratory, ECG and scan facilities support the doctors in finding the cause of a problem, and physiotherapy and dental care are offered for everyday health needs.</p>
          </Reveal>
          <h3 className="mt-10 text-xl font-bold">What a visit looks like</h3>
          <ol className="mt-5">
            {steps.map(([title, text], i) => (
              <li key={title}>
                <Reveal from="right" delay={i * 120} className="flex gap-4 pb-6">
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-mist font-display font-bold text-teal">{i + 1}</span>
                  <div><p className="font-semibold">{title}</p><p className="text-marine/70">{text}</p></div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
