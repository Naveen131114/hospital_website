import { useState } from 'react'

/* Drawn stand-in, used until a transparent PNG is placed in public/images/. */
function Drawing({ female, className }) {
  const skin = female ? '#c98d66' : '#b97c54'
  const hair = '#231a17'
  return (
    <svg viewBox="0 0 240 420" className={className} aria-hidden="true">
      {female && <path d="M62 105C55 20 185 20 178 105l8 80q-66 30-132 0z" fill={hair} />}
      <path d="M102 140h36v48h-36z" fill={skin} />
      <path d="M12 420V260c0-50 32-70 90-84l18 26 18-26c58 14 90 34 90 84v160z" fill="#fff" stroke="#9fc9cc" strokeWidth="2" />
      <path d="M100 178l20 26 20-26 8 6-18 76v160h-20V260l-18-76z" fill={female ? '#0b7f83' : '#0a3350'} />
      <path d="M100 178l-26 14 14 44-10 10 42 58zM140 178l26 14-14 44 10 10-42 58z" fill="#eef6f7" stroke="#9fc9cc" strokeWidth="2" />
      <ellipse cx="120" cy="100" rx="45" ry="53" fill={skin} />
      <path d={female ? 'M73 105C68 30 172 30 167 105c-18-6-40-22-52-42-9 22-24 36-42 42z' : 'M74 98C62 30 160 22 168 70q6 12-2 30c-8-34-30-26-50-30-24-4-36 4-42 28z'} fill={hair} />
      <g fill={hair}><circle cx="102" cy="104" r="4" /><circle cx="138" cy="104" r="4" /></g>
      <path d="M104 128q16 12 32 0" fill="none" stroke="#5a2f22" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M88 188c-8 50-2 90 22 92m42-92c10 34 12 62 8 82" fill="none" stroke="#33474f" strokeWidth="5" strokeLinecap="round" />
      <circle cx="116" cy="281" r="11" fill="#9fb3ba" stroke="#33474f" strokeWidth="4" />
      <circle cx="159" cy="278" r="7" fill="#33474f" />
      <path d="M48 300v120M192 300v120M158 330h26" stroke="#9fc9cc" strokeWidth="2" />
    </svg>
  )
}

export default function DoctorCutout({ file, female = false, className = '' }) {
  const [missing, setMissing] = useState(false)
  if (missing) return <Drawing female={female} className={className} />
  return <img src={`./images/${file}`} alt="" onError={() => setMissing(true)} className={`object-contain object-bottom ${className}`} />
}
