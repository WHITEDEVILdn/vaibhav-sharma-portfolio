import { motion } from 'framer-motion'
import { SOCIALS, PROFILE } from '../constants/data'
import { fadeUp, viewportOnce } from '../utils/motionVariants'

export default function Footer() {
  return (
    <footer className="relative section-padding pt-16 pb-8 border-t border-white/5">
      <div className="container-max flex flex-col gap-10">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-8"
        >
          <div>
            <p className="font-display text-2xl sm:text-3xl text-ink">
              Let&rsquo;s build something{' '}
              <span className="text-gradient">worth remembering.</span>
            </p>
            <p className="text-muted text-sm mt-2">
              {PROFILE.name} · {PROFILE.location}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {SOCIALS.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target={s.href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                data-cursor-hover
                aria-label={s.label}
                title={s.label}
                style={{
                  color: s.color,
                  border: `1px solid ${s.color}35`,
                }}
                className="w-11 h-11 flex items-center justify-center rounded-full glass text-muted hover:text-ink hover:shadow-glow transition-all duration-300"
              >
                <s.icon size={20} />
              </a>
            ))}
          </div>
        </motion.div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted font-mono">
          <span>&copy; {new Date().getFullYear()} {PROFILE.name}. All rights reserved.</span>
          <span>Designed &amp; built from scratch — no templates.</span>
        </div>
      </div>
    </footer>
  )
}

