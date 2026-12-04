import { useEffect, useRef } from 'react'
import { reducedMotion } from '../hooks.js'

/** One bubble that smoothly follows the mouse pointer. Not shown for touch input. */
export default function CursorBubble() {
  const ref = useRef(null)

  useEffect(() => {
    const bubble = ref.current
    const target = { x: 0, y: 0 }
    const pos = { x: 0, y: 0 }
    const ease = reducedMotion() ? 1 : 0.18
    let frame, visible = false

    const loop = () => {
      pos.x += (target.x - pos.x) * ease
      pos.y += (target.y - pos.y) * ease
      bubble.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%)`
      frame = requestAnimationFrame(loop)
    }
    const hide = () => { visible = false; bubble.style.opacity = '0' }
    const move = (e) => {
      if (e.pointerType !== 'mouse') return hide()
      target.x = e.clientX
      target.y = e.clientY
      if (!visible) { pos.x = target.x; pos.y = target.y; visible = true; bubble.style.opacity = '1' }
    }

    loop()
    window.addEventListener('pointermove', move, { passive: true })
    document.documentElement.addEventListener('mouseleave', hide)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', move)
      document.documentElement.removeEventListener('mouseleave', hide)
    }
  }, [])

  return <div ref={ref} data-cursor-bubble aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-50 size-12 rounded-full border-2 border-teal/70 bg-aqua/30 opacity-0 transition-opacity" />
}
