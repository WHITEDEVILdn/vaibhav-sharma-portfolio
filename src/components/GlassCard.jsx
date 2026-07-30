import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'

/**
 * A glass-surfaced card with a subtle 3D tilt that follows the pointer.
 * tilt=false renders a static glass surface (used where tilt would be noise).
 */
export default function GlassCard({
  children,
  className = '',
  tilt = true,
  glow = 'primary',
  ...props
}) {
  const ref = useRef(null)
  const rotateXVal = useMotionValue(0)
  const rotateYVal = useMotionValue(0)
  const rotateX = useSpring(rotateXVal, { stiffness: 150, damping: 18 })
  const rotateY = useSpring(rotateYVal, { stiffness: 150, damping: 18 })

  const glowMap = {
    primary: 'hover:shadow-glow',
    secondary: 'hover:shadow-glow-violet',
    accent: 'hover:shadow-glow-cyan',
  }

  function handleMove(e) {
    if (!tilt) return
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width - 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5
    rotateYVal.set(px * 10)
    rotateXVal.set(py * -10)
  }

  function handleLeave() {
    rotateXVal.set(0)
    rotateYVal.set(0)
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        rotateX: tilt ? rotateX : 0,
        rotateY: tilt ? rotateY : 0,
        transformStyle: 'preserve-3d',
      }}
      className={`glass rounded-xl2 shadow-card transition-shadow duration-500 ${glowMap[glow]} ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  )
}
