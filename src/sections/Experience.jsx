import { motion } from 'framer-motion'
import SectionHeading from '../components/SectionHeading'
import GlassCard from '../components/GlassCard'
import { EXPERIENCE } from '../constants/data'
import { fadeUp, viewportOnce } from '../utils/motionVariants'

export default function Experience() {
  return (
    <section id="experience" className="relative section-padding py-28 lg:py-36">
      <div className="container-max flex flex-col gap-16">
        <SectionHeading
          eyebrow="Experience"
          title="Hands-on Development Experience"
        />

        <div className="relative max-w-3xl">
          <div className="absolute left-[11px] top-2 bottom-2 w-px bg-gradient-to-b from-primary via-secondary to-transparent" />
          <div className="flex flex-col gap-10">
            {EXPERIENCE.map((item, i) => (
              <motion.div
                key={item.title}
                variants={fadeUp}
                custom={i * 0.1}
                initial="hidden"
                whileInView="show"
                viewport={viewportOnce}
                className="relative pl-10"
              >
                <span className="absolute left-0 top-2 w-6 h-6 rounded-full glass-strong flex items-center justify-center">
                  <span className="w-2 h-2 rounded-full bg-primary shadow-glow" />
                </span>
                <GlassCard tilt={false} className="p-6">
                  <p className="font-mono text-xs text-accent tracking-widest uppercase">
                    {item.year}
                  </p>
                  <h3 className="font-display text-xl text-ink mt-2">
                    {item.title}
                  </h3>
                  <p className="text-muted text-sm mt-1">{item.place}</p>
                  <p className="text-muted text-sm mt-3 leading-relaxed">
                    {item.detail}
                  </p>
                  <div className="flex flex-wrap gap-2 mt-4">
                    {item.stack.map((s) => (
                      <span
                        key={s}
                        className="px-2.5 py-1 rounded-full bg-white/5 text-[11px] text-muted font-mono"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
