import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { gallery } from '../data/hospital.js'
import { Heading, Photo, Reveal } from './ui.jsx'

const filters = ['all', ...new Set(gallery.map(g => g.type))]
const label = (s) => s[0].toUpperCase() + s.slice(1)

export default function Gallery() {
  const [filter, setFilter] = useState('all')
  const [index, setIndex] = useState(null)
  const dialog = useRef(null)
  const items = gallery.filter(g => filter === 'all' || g.type === filter)
  const step = (n) => setIndex(i => (i + n + items.length) % items.length)

  useEffect(() => {
    if (index !== null && !dialog.current.open) dialog.current.showModal()
  }, [index])

  return (
    <section id="gallery" className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Heading title="Inside the hospital" text="Select a picture to see it larger." />
        <div className="mb-8 flex flex-wrap gap-2">
          {filters.map(f => (
            <button key={f} onClick={() => setFilter(f)} aria-pressed={filter === f}
              className={`rounded-full px-5 py-2 font-medium transition ${filter === f ? 'bg-marine text-white' : 'bg-mist hover:bg-aqua/50'}`}>{label(f)}</button>
          ))}
        </div>
        <div className="grid auto-rows-[220px] gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((g, i) => (
            <Reveal key={g.file} from="zoom" delay={i * 100} className={filter === 'all' && i === 0 ? 'sm:row-span-2' : ''}>
              <button onClick={() => setIndex(i)} className="group relative block h-full w-full overflow-hidden rounded-3xl">
                <Photo {...g} className="h-full w-full transition duration-700 group-hover:scale-110" />
                <span className="absolute inset-x-0 bottom-0 bg-marine/85 px-5 py-3 text-left font-semibold text-white">{g.title}</span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {index !== null && (
        <dialog ref={dialog} onClose={() => setIndex(null)} aria-label="Photo viewer"
          onKeyDown={(e) => { if (e.key === 'ArrowLeft') step(-1); if (e.key === 'ArrowRight') step(1) }}
          className="m-auto w-[min(92vw,56rem)] overflow-hidden rounded-2xl bg-marine text-white backdrop:bg-black/80">
          <div className="aspect-[4/3] max-h-[70vh] w-full">
            <Photo key={items[index].file} {...items[index]} className="h-full w-full" />
          </div>
          <div className="flex items-center justify-between gap-3 p-4">
            <button onClick={() => step(-1)} aria-label="Previous photo" className="rounded-full bg-white/15 p-2"><ChevronLeft /></button>
            <p className="flex-1 text-center font-semibold">{items[index].title}</p>
            <button onClick={() => step(1)} aria-label="Next photo" className="rounded-full bg-white/15 p-2"><ChevronRight /></button>
            <button onClick={() => dialog.current.close()} aria-label="Close" className="rounded-full bg-coral p-2"><X /></button>
          </div>
        </dialog>
      )}
    </section>
  )
}
