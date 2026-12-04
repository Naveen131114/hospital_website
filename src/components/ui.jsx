import { useState } from 'react'
import { useInView } from '../hooks.js'

export function Reveal({ children, from = 'up', delay = 0, className = '' }) {
  const [ref, inView] = useInView()
  return (
    <div ref={ref} className={`reveal reveal-${from} ${inView ? 'is-visible' : ''} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  )
}

export function Words({ text, delay = 0 }) {
  return text.split(' ').map((word, i) => (
    <span key={i}>
      <span className="word-mask"><span className="word" style={{ transitionDelay: `${delay + i * 90}ms` }}>{word}</span></span>{' '}
    </span>
  ))
}

export function Heading({ title, text, light = false }) {
  const [ref, inView] = useInView(0.3)
  return (
    <div ref={ref} className={`mb-12 max-w-2xl ${inView ? 'is-visible' : ''}`}>
      <h2 className="text-3xl font-bold sm:text-4xl lg:text-5xl"><Words text={title} /></h2>
      {text && <p className={`mt-4 text-lg ${light ? 'text-white/80' : 'text-marine/70'}`}>{text}</p>}
    </div>
  )
}

/* Drawn placeholders, shown until the real photo is placed in public/images/. */
const art = {
  exterior: <>
    <circle cx="320" cy="70" r="28" fill="#f4b740" />
    <path d="M40 260V130h90V80h140v50h90v130z" fill="#fff" />
    <path d="M186 98h28v18h18v28h-18v18h-28v-18h-18v-28h18z" fill="#d63b45" />
    {[60, 95, 150, 185, 220, 285, 320].map(x => <rect key={x} x={x} y="180" width="20" height="28" rx="3" fill="#0b7f83" />)}
    <path d="M180 260v-34a20 20 0 0 1 40 0v34z" fill="#0a3350" />
  </>,
  diagnostic: <>
    <circle cx="170" cy="150" r="100" fill="#fff" />
    <circle cx="170" cy="150" r="52" fill="#0a3350" />
    <rect x="150" y="176" width="200" height="22" rx="11" fill="#0b7f83" />
    <rect x="290" y="198" width="22" height="62" fill="#0b7f83" />
  </>,
  interior: <>
    <rect x="40" y="50" width="110" height="90" rx="8" fill="#fff" />
    <path d="M95 50v90M40 95h110" stroke="#7fd6cf" strokeWidth="6" />
    <rect x="80" y="185" width="250" height="35" rx="10" fill="#fff" />
    <rect x="90" y="165" width="70" height="24" rx="12" fill="#f4b740" />
    <path d="M75 150v110M335 185v75" stroke="#0a3350" strokeWidth="10" strokeLinecap="round" />
  </>,
  infrastructure: <>
    <rect x="110" y="60" width="180" height="120" rx="14" fill="#0a3350" />
    <path d="M125 125h40l12-30 18 55 14-40 9 15h57" fill="none" stroke="#7fd6cf" strokeWidth="6" strokeLinejoin="round" />
    <path d="M200 180v70M150 255h100" stroke="#fff" strokeWidth="14" strokeLinecap="round" />
  </>,
}

export function Photo({ file, title, type, className = '' }) {
  const [missing, setMissing] = useState(false)
  if (missing) {
    return (
      <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" role="img" aria-label={`${title} (illustration)`} className={className}>
        <rect width="400" height="300" fill="#bfe8e6" />
        <rect y="260" width="400" height="40" fill="#7fd6cf" />
        {art[type]}
      </svg>
    )
  }
  return <img src={`./images/${file}`} alt={title} loading="lazy" onError={() => setMissing(true)} className={`object-cover ${className}`} />
}
