import { useEffect, useRef } from 'react'

/**
 * Layered ambient background:
 * - animated grid (depth layer)
 * - two drifting blurred orbs (CSS animation, GPU-cheap)
 * - canvas-based aurora ribbons drawn with soft gradients
 * - subtle mouse-follow light
 * - noise overlay (see .noise in index.css)
 */
export default function AuroraBackground() {
  const canvasRef = useRef(null)
  const mouseRef = useRef({ x: 0.5, y: 0.5 })

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined
    const ctx = canvas.getContext('2d')
    let raf
    let width = (canvas.width = window.innerWidth)
    let height = (canvas.height = window.innerHeight)

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    const ribbons = [
      { color: 'rgba(59,130,246,0.20)', speed: 0.0006, amp: 90, base: 0.25 },
      { color: 'rgba(139,92,246,0.16)', speed: 0.0004, amp: 120, base: 0.55 },
      { color: 'rgba(34,211,238,0.14)', speed: 0.0005, amp: 70, base: 0.8 },
    ]

    function resize() {
      width = canvas.width = window.innerWidth
      height = canvas.height = window.innerHeight
    }
    window.addEventListener('resize', resize)

    function draw(t) {
      ctx.clearRect(0, 0, width, height)
      ribbons.forEach((r, i) => {
        ctx.beginPath()
        const yBase = height * r.base
        ctx.moveTo(0, yBase)
        for (let x = 0; x <= width; x += 20) {
          const y =
            yBase +
            Math.sin(x * 0.0025 + t * r.speed + i) * r.amp +
            (mouseRef.current.y - 0.5) * 60
          ctx.lineTo(x, y)
        }
        ctx.lineTo(width, height)
        ctx.lineTo(0, height)
        ctx.closePath()
        const grad = ctx.createLinearGradient(0, yBase - r.amp, 0, height)
        grad.addColorStop(0, r.color)
        grad.addColorStop(1, 'rgba(5,8,22,0)')
        ctx.fillStyle = grad
        ctx.fill()
      })
      if (!prefersReduced) raf = requestAnimationFrame(draw)
    }

    raf = requestAnimationFrame(draw)
    if (prefersReduced) draw(0)

    function handleMouse(e) {
      mouseRef.current = { x: e.clientX / width, y: e.clientY / height }
    }
    window.addEventListener('mousemove', handleMouse, { passive: true })

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', handleMouse)
    }
  }, [])

  return (
    <div
      className="fixed inset-0 -z-10 overflow-hidden noise relative"
      aria-hidden="true"
    >
      {/* Base */}
      <div className="absolute inset-0 bg-base" />

      {/* Animated grid */}
      <div
        className="absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(168,178,223,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(168,178,223,0.5) 1px, transparent 1px)',
          backgroundSize: '56px 56px',
          maskImage:
            'radial-gradient(ellipse 60% 50% at 50% 30%, black 40%, transparent 90%)',
        }}
      />

      {/* Aurora canvas */}
      <canvas ref={canvasRef} className="absolute inset-0" />

      {/* Floating orbs */}
      <div className="absolute -top-40 left-[8%] w-[420px] h-[420px] rounded-full bg-primary/25 blur-[120px] animate-float" />
      <div className="absolute top-[40%] right-[6%] w-[380px] h-[380px] rounded-full bg-secondary/25 blur-[120px] animate-float-delay" />
      <div className="absolute bottom-[-10%] left-[35%] w-[340px] h-[340px] rounded-full bg-accent/20 blur-[120px] animate-float" />

      {/* Vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 50% 0%, transparent 40%, #050816 100%)',
        }}
      />
    </div>
  )
}
