import { useEffect, useRef } from 'react'
import { reducedMotion } from '../hooks.js'

/** Full-screen bubbles: they drift upward, move away from the pointer and leave a trail. */
export default function BubbleField() {
  const ref = useRef(null)

  useEffect(() => {
    if (reducedMotion()) return
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const mouse = { x: -999, y: -999 }
    let width, height, frame, bubbles = [], trail = []

    const make = () => ({ x: Math.random() * width, y: Math.random() * height, r: 5 + Math.random() * 22, speed: 0.2 + Math.random() * 0.6, vx: 0, vy: 0 })

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = width * dpr
      canvas.height = height * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      bubbles = Array.from({ length: width < 640 ? 14 : 34 }, make)
    }

    const draw = (x, y, r, alpha) => {
      ctx.beginPath()
      ctx.arc(x, y, r, 0, Math.PI * 2)
      ctx.fillStyle = `rgba(43,184,180,${alpha * 0.45})`
      ctx.strokeStyle = `rgba(43,184,180,${alpha})`
      ctx.fill()
      ctx.stroke()
    }

    const loop = () => {
      ctx.clearRect(0, 0, width, height)
      for (const b of bubbles) {
        const dx = b.x - mouse.x, dy = b.y - mouse.y
        const dist = Math.hypot(dx, dy) || 1
        if (dist < 150) {
          const push = (150 - dist) / 150
          b.vx += (dx / dist) * push
          b.vy += (dy / dist) * push
        }
        b.vx *= 0.93
        b.vy *= 0.93
        b.x += b.vx
        b.y += b.vy - b.speed
        if (b.y < -b.r) { b.y = height + b.r; b.x = Math.random() * width }
        if (b.x < -b.r) b.x = width + b.r
        if (b.x > width + b.r) b.x = -b.r
        draw(b.x, b.y, b.r, 0.35)
      }
      trail = trail.filter(t => t.life > 0)
      for (const t of trail) {
        t.life -= 0.02
        t.y -= 0.8
        t.x += t.drift
        draw(t.x, t.y, t.r * t.life, t.life * 0.8)
      }
      frame = requestAnimationFrame(loop)
    }

    const move = (e) => {
      mouse.x = e.clientX
      mouse.y = e.clientY
      if (trail.length < 40) trail.push({ x: e.clientX, y: e.clientY, r: 4 + Math.random() * 9, drift: Math.random() - 0.5, life: 1 })
    }
    const leave = () => { mouse.x = mouse.y = -999 }

    resize()
    loop()
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('pointerup', leave)
    document.addEventListener('mouseleave', leave)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', leave)
      document.removeEventListener('mouseleave', leave)
    }
  }, [])

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 z-30 h-full w-full" />
}
