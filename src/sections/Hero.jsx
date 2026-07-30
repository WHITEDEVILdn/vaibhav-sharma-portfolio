import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiArrowDown, FiMapPin } from 'react-icons/fi'
import { SiReact, SiJavascript, SiTailwindcss, SiNextdotjs } from 'react-icons/si'
import { PROFILE, profilePhoto } from '../constants/data'
import MagneticButton from '../components/MagneticButton'

const FLOATING_ICONS = [
  { Icon: SiReact, className: '-top-2 -left-6 sm:left-0', delay: 0 },
  { Icon: SiJavascript, className: 'bottom-10 -left-8 sm:-left-4', delay: 0.6 },
  { Icon: SiTailwindcss, className: 'top-6 -right-6 sm:-right-2', delay: 0.3 },
  { Icon: SiNextdotjs, className: 'bottom-0 -right-8 sm:-right-4', delay: 0.9 },
]

function ProfilePortrait() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.9, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="relative mx-auto w-[220px] h-[220px] sm:w-[280px] sm:h-[280px] lg:w-[320px] lg:h-[320px]"
    >
      {/* Rotating gradient glow ring */}
      <div className="absolute -inset-3 rounded-full bg-[conic-gradient(from_0deg,#3B82F6,#8B5CF6,#22D3EE,#3B82F6)] opacity-70 blur-md animate-spin-slow" />
      <div className="absolute -inset-3 rounded-full bg-[conic-gradient(from_0deg,#3B82F6,#8B5CF6,#22D3EE,#3B82F6)] opacity-90 animate-spin-slow [mask-image:radial-gradient(circle,transparent_62%,black_64%)]" />

      {/* Portrait */}
      <div className="absolute inset-1.5 rounded-full overflow-hidden glass-strong shadow-glow">
        <img
          src={profilePhoto}
          alt={PROFILE.name}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Floating tech chips orbiting the portrait */}
      <div className="hidden sm:block">
        {FLOATING_ICONS.map(({ Icon, className, delay }, i) => (
          <motion.div
            key={i}
            className={`absolute ${className} w-12 h-12 rounded-2xl glass flex items-center justify-center text-muted`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: [0, -10, 0] }}
            transition={{
              opacity: { duration: 0.6, delay: 0.6 + delay },
              y: { duration: 4.5 + i, repeat: Infinity, ease: 'easeInOut', delay },
            }}
          >
            <Icon size={20} />
          </motion.div>
        ))}
      </div>

      {/* Identity badge, echoing a "portfolio project by" tag */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 1 }}
        className="absolute -bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap px-4 py-2 rounded-full glass-strong shadow-card flex items-center gap-2"
      >
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
        </span>
        <span className="text-xs text-ink font-medium">{PROFILE.name}</span>
      </motion.div>
    </motion.div>
  )
}

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0)

  useEffect(() => {
    const id = setInterval(() => {
      setRoleIndex((i) => (i + 1) % PROFILE.roles.length)
    }, 2600)
    return () => clearInterval(id)
  }, [])

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center section-padding pt-32 pb-24 overflow-hidden"
    >
      <div className="container-max relative grid lg:grid-cols-[1.15fr_0.85fr] gap-16 lg:gap-8 items-center">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-2 mb-8 w-fit px-4 py-2 rounded-full glass text-xs font-mono text-muted"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
            </span>
            {PROFILE.availability}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30, filter: 'blur(10px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="font-display font-medium tracking-tight leading-[0.95] text-[13vw] sm:text-[8vw] lg:text-[4.6vw] xl:text-[68px]"
          >
            <span className="block text-ink">Hi, I&rsquo;m</span>
            <span className="block text-gradient-animated">{PROFILE.name}</span>
          </motion.h1>

          <div className="mt-6 h-10 sm:h-12 overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.p
                key={roleIndex}
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -30, opacity: 0 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="font-display text-2xl sm:text-3xl lg:text-4xl text-muted"
              >
                {PROFILE.roles[roleIndex]}
              </motion.p>
            </AnimatePresence>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-6 max-w-xl text-muted text-base sm:text-lg leading-relaxed flex items-center gap-2"
          >
            <FiMapPin className="shrink-0 text-accent" />
            Building fast, refined interfaces from {PROFILE.location} — for
            founders and teams who care about the details.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.55 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <MagneticButton
              as="a"
              href="#projects"
              className="inline-flex items-center px-7 py-3.5 rounded-full bg-gradient-to-r from-primary to-secondary text-white text-sm font-medium shadow-glow hover:opacity-90 transition-opacity"
            >
              View My Work
            </MagneticButton>
            <MagneticButton
              as="a"
              href="#contact"
              className="inline-flex items-center px-7 py-3.5 rounded-full glass text-ink text-sm font-medium hover:shadow-glow-cyan transition-shadow"
            >
              Hire Me
            </MagneticButton>
          </motion.div>
        </div>

        <ProfilePortrait />
      </div>

      <motion.a
        href="#about"
        data-cursor-hover
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted"
        aria-label="Scroll to About"
      >
        <span className="font-mono text-[10px] tracking-widest uppercase">Scroll</span>
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <FiArrowDown size={16} />
        </motion.span>
      </motion.a>
    </section>
  )
}
