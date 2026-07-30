import { motion } from 'framer-motion'
import { fadeUp, viewportOnce } from '../utils/motionVariants'

export default function SectionHeading({ eyebrow, title, description, align = 'left' }) {
  const alignment = align === 'center' ? 'items-center text-center mx-auto' : 'items-start text-left'

  return (
    <div className={`flex flex-col gap-4 max-w-2xl ${alignment}`}>
      {eyebrow && (
        <motion.span
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="font-mono text-xs tracking-[0.25em] uppercase text-accent"
        >
          {eyebrow}
        </motion.span>
      )}
      <motion.h2
        variants={fadeUp}
        custom={0.1}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        className="font-display text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-ink"
      >
        {title}
      </motion.h2>
      {description && (
        <motion.p
          variants={fadeUp}
          custom={0.2}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="text-muted text-base sm:text-lg leading-relaxed"
        >
          {description}
        </motion.p>
      )}
    </div>
  )
}
