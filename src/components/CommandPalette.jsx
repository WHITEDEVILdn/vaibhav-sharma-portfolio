import { useEffect, useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiSearch, FiArrowRight } from 'react-icons/fi'
import { NAV_LINKS, SOCIALS, PROFILE } from '../constants/data'

export default function CommandPalette({ open, onClose }) {
  const [query, setQuery] = useState('')

  const commands = useMemo(
    () => [
      ...NAV_LINKS.map((l) => ({
        id: l.href,
        label: `Go to ${l.label}`,
        action: () => {
          document.querySelector(l.href)?.scrollIntoView({ behavior: 'smooth' })
        },
      })),
      ...SOCIALS.map((s) => ({
        id: s.href,
        label: `Open ${s.label}`,
        action: () => window.open(s.href, '_blank', 'noopener'),
      })),
      {
        id: 'copy-email',
        label: `Copy email (${PROFILE.email})`,
        action: () => navigator.clipboard?.writeText(PROFILE.email),
      },
    ],
    []
  )

  const filtered = commands.filter((c) =>
    c.label.toLowerCase().includes(query.toLowerCase())
  )

  useEffect(() => {
    function handleKey(e) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        onClose(true)
      }
      if (e.key === 'Escape') onClose(false)
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [onClose])

  useEffect(() => {
    if (!open) setQuery('')
  }, [open])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[150] flex items-start justify-center pt-24 sm:pt-36 px-4 bg-black/50 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => onClose(false)}
        >
          <motion.div
            initial={{ opacity: 0, y: -16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -16, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg glass-strong rounded-xl2 shadow-card overflow-hidden"
          >
            <div className="flex items-center gap-3 px-5 py-4 border-b border-white/10">
              <FiSearch className="text-muted" />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command or search…"
                className="bg-transparent outline-none text-ink placeholder:text-muted flex-1 text-sm"
              />
              <kbd className="font-mono text-[10px] text-muted border border-white/10 rounded px-1.5 py-0.5">
                ESC
              </kbd>
            </div>
            <ul className="max-h-72 overflow-y-auto py-2">
              {filtered.length === 0 && (
                <li className="px-5 py-4 text-sm text-muted">No matches.</li>
              )}
              {filtered.map((c) => (
                <li key={c.id}>
                  <button
                    onClick={() => {
                      c.action()
                      onClose(false)
                    }}
                    className="w-full flex items-center justify-between px-5 py-3 text-sm text-ink hover:bg-white/5 transition-colors"
                  >
                    {c.label}
                    <FiArrowRight className="text-muted" size={14} />
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
