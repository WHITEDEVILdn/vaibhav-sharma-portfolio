import { useEffect, useRef } from 'react'
import gsap from 'gsap'

/**
 * Animates a numeric value from 0 to `value` once it scrolls into view,
 * using GSAP's tween engine directly against a plain object (no DOM
 * measurement libraries needed).
 */
export default function Counter({ value, suffix = '', duration = 1.6 }) {
  const spanRef = useRef(null)
  const hasRun = useRef(false)

  useEffect(() => {
    const el = spanRef.current
    if (!el) return undefined

    const obj = { val: 0 }
    let observer

    const animate = () => {
      if (hasRun.current) return
      hasRun.current = true
      gsap.to(obj, {
        val: value,
        duration,
        ease: 'power3.out',
        onUpdate: () => {
          el.textContent = Math.round(obj.val) + suffix
        },
      })
    }

    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) animate()
        })
      },
      { threshold: 0.4 }
    )
    observer.observe(el)

    return () => observer.disconnect()
  }, [value, suffix, duration])

  return <span ref={spanRef}>0{suffix}</span>
}
