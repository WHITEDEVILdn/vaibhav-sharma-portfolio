import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiArrowDown, FiMapPin, FiDownload } from 'react-icons/fi'
import { SiReact, SiPython, SiSpringboot, SiMysql, SiTypescript } from 'react-icons/si'
import { FaJava } from 'react-icons/fa'
import { PROFILE, profilePhoto, SOCIALS } from '../constants/data'
import MagneticButton from '../components/MagneticButton'

const FLOATING_ICONS = [
  {
    Icon: FaJava,
    name: 'Java',
    color: '#F89820',
    className: '-top-3 left-2',
    delay: 0,
  },
  {
    Icon: SiPython,
    name: 'Python',
    color: '#FFD343',
    className: '-top-3 right-2',
    delay: 0.4,
  },
  {
    Icon: SiReact,
    name: 'React',
    color: '#61DAFB',
    className: 'top-[42%] -left-9',
    delay: 0.8,
  },
  {
    Icon: SiSpringboot,
    name: 'Spring Boot',
    color: '#6DB33F',
    className: 'top-[42%] -right-9',
    delay: 1.2,
  },
  {
    Icon: SiMysql,
    name: 'MySQL',
    color: '#38BDF8',
    className: 'bottom-0 -left-1',
    delay: 1.6,
  },
  {
    Icon: SiTypescript,
    name: 'TypeScript',
    color: '#3178C6',
    className: 'bottom-0 -right-1',
    delay: 2,
  },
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
        {FLOATING_ICONS.map(({ Icon, name, color, className, delay }, i) => (
          <motion.div
            key={name}
            title={name}
            aria-label={name}
            whileHover={{ scale: 1.18 }}
            style={{
              backgroundColor: `${color}15`,
              borderColor: `${color}55`,
              boxShadow: `0 0 22px ${color}25`,
            }}
            className={`absolute ${className} z-20 w-14 h-14 rounded-2xl flex items-center justify-center border backdrop-blur-xl cursor-default`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: [0, -10, 0] }}
            transition={{
              opacity: { duration: 0.6, delay: 0.6 + delay },
              y: { duration: 4.5 + i, repeat: Infinity, ease: 'easeInOut', delay },
            }}
          >
            <Icon size={30} style={{ color, filter: `drop-shadow(0 0 8px ${color}55)` }} />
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

          <div className="mt-6 min-h-[3.5rem] sm:min-h-[4rem]">
            <AnimatePresence mode="wait">
              <motion.p
                key={roleIndex}
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -30, opacity: 0 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="font-display text-xl sm:text-2xl lg:text-3xl text-muted"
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
            Building full-stack applications, backend services and AI-powered tools. Based in {PROFILE.location}.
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
              Contact Me
            </MagneticButton>

            <motion.a
              href={PROFILE.resumeUrl}
              download="Vaibhav_Sharma_Resume.pdf"
              whileHover={{ y: -3, scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-cyan-400/30 bg-cyan-400/5 text-accent text-sm font-medium hover:bg-cyan-400/10 hover:shadow-glow-cyan transition-all"
            >
              <FiDownload size={17} />
              Download Resume
            </motion.a>
                      </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.7 }}
            className="mt-8 flex flex-col gap-3"
          >
            <span className="text-xs font-mono uppercase tracking-widest text-muted">
              Connect with me
            </span>

            <div className="flex flex-wrap items-center gap-3">
              {SOCIALS.filter(s =>
                ['GitHub', 'LinkedIn', 'LeetCode'].includes(s.label)
              ).map(s => (
                <motion.a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  whileHover={{ y: -4, scale: 1.05 }}
                  whileTap={{ scale: 0.96 }}
                  className="glass rounded-xl px-4 py-3 flex items-center gap-2 text-sm border transition-all"
                  style={{
                    color: s.color,
                    borderColor: `${s.color}35`,
                  }}
                >
                  <s.icon size={20} />
                  <span>{s.label}</span>
                </motion.a>
              ))}
            </div>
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



