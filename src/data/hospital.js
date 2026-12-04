import { Activity, Baby, FlaskConical, HeartPulse, ScanLine, Stethoscope, Syringe, Accessibility } from 'lucide-react'

export const hospital = {
  name: 'Fatima Hospital',
  address: ['Mettupatti,', 'Dindigul,', 'Tamil Nadu - 624 002'],
  tagline: 'Compassionate Care. Trusted Service. Since 1975.',
  contacts: { phone: '9150931724', whatsapp: '9150931724', email: 'fatimahospitaldindigul@gmail.com', mapUrl: 'https://maps.app.goo.gl/bqWJXitcWyVctU7v9' },
  doctor: { name: 'Sr. Dr. Jaya, MBBS, MD', role: 'Medical Leadership', message: 'Welcome to Fatima Hospital. We are committed to offering thoughtful, respectful care to every person and family who visits us.' },
}

export const services = [
  ['Laparoscopic Surgery', 'Laparoscopic surgical procedures are available.', Activity],
  ['Laboratory', 'Blood testing and related laboratory services.', FlaskConical],
  ['ECG', 'ECG testing facilities for cardiac assessment.', HeartPulse],
  ['Scan', 'Scanning and diagnostic imaging facilities.', ScanLine],
  ['Dental Care', 'Dedicated dental services for patients.', Stethoscope],
  ['Physiotherapy', 'Physiotherapy services to support recovery.', Accessibility],
  ['Emergency Care', 'Emergency treatment is available around the clock.', Syringe],
  ['Maternity Care', 'Maternity and delivery services are available 24/7.', Baby],
]

export const gallery = [
  { title: 'Hospital Exterior', file: 'hospital-exterior-tab-mobile.webp', type: 'exterior', icon: 'Building' },
  { title: 'Diagnostic Facilities', file: 'scan-machine.webp', type: 'diagnostic', icon: 'Scan' },
  { title: 'Patient Care Areas', file: 'hospital-interior-1.png', type: 'interior', icon: 'Heart' },
  { title: 'Hospital Infrastructure', file: 'equipment-1.jpg', type: 'infrastructure', icon: 'Plus' },
  { title: 'Hospital Interior', file: 'hospital-interior-1.webp', type: 'interior', icon: 'Cross' },
]

export const links = {
  tel: `tel:+91${hospital.contacts.phone}`,
  whatsapp: (text = `Hello ${hospital.name}, I would like some information.`) =>
    `https://wa.me/91${hospital.contacts.whatsapp}?text=${encodeURIComponent(text)}`,
  mail: `mailto:${hospital.contacts.email}`,
  mapEmbed: `https://www.google.com/maps?q=${encodeURIComponent('Fatima Hospital, Mettupatti, Dindigul 624002')}&output=embed`,
}

export const nav = [
  ['home', 'Home'], ['about', 'About'], ['services', 'Services'],
  ['doctor', 'Doctor'], ['gallery', 'Gallery'], ['contact', 'Contact'],
]
