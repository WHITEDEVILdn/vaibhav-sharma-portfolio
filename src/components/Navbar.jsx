import { useEffect, useState } from 'react'
import { motion, AnimatePresence, useMotionValueEvent, useScroll } from 'framer-motion'
import { FiMenu, FiX, FiCommand } from 'react-icons/fi'
import { NAV_LINKS, PROFILE } from '../constants/data'
import useActiveSection from '../hooks/useActiveSection'
import MagneticButton from './MagneticButton'

export default function Navbar({ onOpenCommandPalette }) {
  const [hidden, setHidden] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const { scrollY } = useScroll()
  const active = useActiveSection(NAV_LINKS.map((l) => l.href.replace('#', '')))

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const previous = scrollY.getPrevious() ?? 0
    setScrolled(latest > 20)
    if (latest > previous && latest > 160) {
      setHidden(true)
    } else {
      setHidden(false)
    }
  })

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  return (
    <>
      <motion.header
        animate={{ y: hidden ? -110 : 0 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-4 sm:top-6 left-0 right-0 z-[80] flex justify-center px-4"
      >
        <nav
          className={`w-full max-w-5xl flex items-center justify-between gap-4 px-4 sm:px-6 py-3 rounded-full transition-colors duration-300 ${
            scrolled ? 'glass-strong shadow-card' : 'bg-transparent'
          }`}
        >
          <a
            href="#hero"
            data-cursor-hover
            className="font-display text-lg font-semibold tracking-tight text-ink shrink-0"
          >
            VS<span className="text-accent">.</span>
          </a>

          <ul className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => {
              const id = link.href.replace('#', '')
              const isActive = active === id
              return (
                <li key={link.href} className="relative">
                  <a
                    href={link.href}
                    data-cursor-hover
                    className={`relative px-4 py-2 text-sm rounded-full transition-colors duration-300 ${
                      isActive ? 'text-ink' : 'text-muted hover:text-ink'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        className="absolute inset-0 rounded-full glass"
                        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      />
                    )}
                    <span className="relative z-10">{link.label}</span>
                  </a>
                </li>
              )
            })}
          </ul>

          <div className="flex items-center gap-2">
            <button
              onClick={onOpenCommandPalette}
              data-cursor-hover
              className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-full glass text-xs text-muted hover:text-ink transition-colors"
              aria-label="Open command palette"
            >
              <FiCommand size={13} />
              <span className="font-mono">K</span>
            </button>

            <MagneticButton
              as="a"
              href={PROFILE.resumeUrl}
              className="hidden md:inline-flex items-center px-5 py-2 rounded-full bg-gradient-to-r from-primary to-secondary text-sm font-medium text-white shadow-glow hover:opacity-90 transition-opacity"
            >
              Hire Me
            </MagneticButton>

            <button
              className="lg:hidden p-2 rounded-full glass text-ink"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              data-cursor-hover
            >
              <FiMenu size={18} />
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="fixed inset-0 z-[95] glass-strong flex flex-col"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex justify-end p-6">
              <button
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="p-2 rounded-full glass text-ink"
              >
                <FiX size={20} />
              </button>
            </div>
            <ul className="flex flex-col items-center justify-center flex-1 gap-8">
              {NAV_LINKS.map((link, i) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * i, duration: 0.4 }}
                >
                  <a
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="font-display text-3xl text-ink"
                  >
                    {link.label}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
