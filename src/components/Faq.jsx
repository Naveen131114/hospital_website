import { hospital, services } from '../data/hospital.js'
import { Heading, Reveal } from './ui.jsx'

const questions = [
  ['Is emergency treatment available at night?', `Yes. Emergency treatment is available around the clock. Call ${hospital.contacts.phone}.`],
  ['Do you provide maternity and delivery services?', 'Yes. Maternity and delivery services are available 24/7.'],
  ['Which services are available?', `${services.map(([name]) => name).join(', ')}.`],
  ['How do I request an appointment?', 'Fill in the appointment form and send it on WhatsApp, or call the hospital. Your time is confirmed only after the hospital replies.'],
  ['What should I bring with me?', 'Bring previous prescriptions, test reports, a list of the medicines you take and an identity document.'],
  ['Where is the hospital?', hospital.address.join(' ')],
]

export default function Faq() {
  return (
    <section id="faq" className="py-20 lg:py-28">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <Heading title="Questions patients ask" />
        {questions.map(([q, a], i) => (
          <Reveal key={q} delay={i * 70}>
            <details className="group mb-3 rounded-2xl bg-mist p-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold">
                {q}<span aria-hidden="true" className="text-2xl text-teal transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-marine/75">{a}</p>
            </details>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
