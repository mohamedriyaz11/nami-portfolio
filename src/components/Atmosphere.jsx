import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'framer-motion'

export default function Atmosphere() {
  const reduced = useReducedMotion()
  const canvas = useRef(null)
  useEffect(() => {
    if (reduced) return
    const surface = canvas.current
    const ctx = surface.getContext('2d')
    if (!ctx) return
    const pointer = { x: -500, y: -500 }
    let frame, width, height
    let trail = []
    const stars = Array.from({ length: 44 }, () => ({ x: Math.random(), y: Math.random(), phase: Math.random() * 6 }))
    function resize() {
      const ratio = Math.min(window.devicePixelRatio || 1, 2)
      width = window.innerWidth
      height = window.innerHeight
      surface.width = width * ratio
      surface.height = height * ratio
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
    }
    function move(event) {
      if (event.pointerType !== 'mouse') return
      pointer.x = event.clientX
      pointer.y = event.clientY
      trail.push({ x: pointer.x, y: pointer.y, life: 21 })
      if (trail.length > 25) trail.shift()
    }
    function render(time) {
      ctx.clearRect(0, 0, width, height)
      for (const star of stars) {
        const x = star.x * width + Math.sin(time / 3800 + star.phase) * 15
        const y = star.y * height + Math.cos(time / 4900 + star.phase) * 18
        const dx = x - pointer.x
        const dy = y - pointer.y
        const influence = Math.max(0, 1 - Math.hypot(dx, dy) / 145)
        ctx.beginPath()
        ctx.fillStyle = `rgba(172,126,93,${0.16 + influence * 0.45})`
        ctx.arc(x + dx * influence * 0.18, y + dy * influence * 0.18, 1.2, 0, Math.PI * 2)
        ctx.fill()
      }
      trail = trail.filter((point) => point.life-- > 1)
      for (const point of trail) {
        ctx.beginPath()
        ctx.fillStyle = `rgba(160,105,70,${point.life / 105})`
        ctx.arc(point.x, point.y, point.life / 6, 0, Math.PI * 2)
        ctx.fill()
      }
      frame = requestAnimationFrame(render)
    }
    resize()
    frame = requestAnimationFrame(render)
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', move, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', move)
    }
  }, [reduced])

  return <><div className="mesh" aria-hidden="true" /><canvas className="atmosphere" aria-hidden="true" ref={canvas} /></>
}
