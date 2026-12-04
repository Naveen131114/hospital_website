import { useEffect, useState } from 'react'
import { MessageCircle, Phone } from 'lucide-react'
import { hospital, links, services } from '../data/hospital.js'
import { Heading, Reveal } from './ui.jsx'

const field = 'mt-1 w-full rounded-xl border border-marine/20 bg-white px-4 py-3 text-marine'
const empty = { name: '', phone: '', service: '', date: '', note: '' }

export default function Appointment() {
  const [form, setForm] = useState(empty)
  const [status, setStatus] = useState('')
  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value })
  const today = new Date().toLocaleDateString('en-CA')

  useEffect(() => {
    const pick = (e) => setForm(f => ({ ...f, service: e.detail }))
    window.addEventListener('pick-service', pick)
    return () => window.removeEventListener('pick-service', pick)
  }, [])

  const submit = (e) => {
    e.preventDefault()
    const text = [
      `Appointment request for ${hospital.name}`,
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      `Service: ${form.service}`,
      form.date && `Preferred date: ${form.date}`,
      form.note && `Message: ${form.note}`,
    ].filter(Boolean).join('\n')
    window.open(links.whatsapp(text), '_blank', 'noopener')
    setStatus('Your message is ready in WhatsApp. Press send there to complete the request.')
  }

  return (
    <section id="appointment" className="bg-mist py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <Heading title="Request an appointment" text="Fill in the form and send it to us on WhatsApp. We will confirm the time with you." />
          <Reveal from="left">
            <p className="font-semibold">In an emergency, do not use the form. Call us now.</p>
            <a href={links.tel} className="pulse-ring mt-4 inline-flex items-center gap-2 rounded-full bg-coral px-6 py-3 font-semibold text-white"><Phone size={18} /> {hospital.contacts.phone}</a>
          </Reveal>
        </div>
        <Reveal from="right">
          <form onSubmit={submit} className="grid gap-4 rounded-3xl bg-white p-6 shadow-xl shadow-marine/10 sm:grid-cols-2 sm:p-8">
            <label className="font-medium">Patient name<input required autoComplete="name" value={form.name} onChange={set('name')} className={field} /></label>
            <label className="font-medium">Mobile number<input required type="tel" inputMode="numeric" autoComplete="tel-national" pattern="[6-9][0-9]{9}" title="Enter a 10-digit mobile number" maxLength={10} value={form.phone} onChange={set('phone')} className={field} /></label>
            <label className="font-medium">Service
              <select required value={form.service} onChange={set('service')} className={field}>
                <option value="">Choose a service</option>
                {services.map(([name]) => <option key={name}>{name}</option>)}
              </select>
            </label>
            <label className="font-medium">Preferred date<input type="date" min={today} value={form.date} onChange={set('date')} className={field} /></label>
            <label className="font-medium sm:col-span-2">Message (optional)<textarea rows={3} value={form.note} onChange={set('note')} className={field} /></label>
            <button className="flex items-center justify-center gap-2 rounded-full bg-teal px-6 py-3.5 font-semibold text-white transition hover:bg-marine sm:col-span-2"><MessageCircle size={19} /> Send on WhatsApp</button>
            <p role="status" className="text-teal sm:col-span-2">{status}</p>
          </form>
        </Reveal>
      </div>
    </section>
  )
}
