import { motion } from 'framer-motion'
import { FiCheckCircle } from 'react-icons/fi'
import SectionHeading from '../components/SectionHeading'
import GlassCard from '../components/GlassCard'
import Counter from '../components/Counter'
import { EDUCATION, QUICK_FACTS } from '../constants/data'
import { fadeUp, staggerContainer, viewportOnce } from '../utils/motionVariants'

const STATS = [
  { value: 5, suffix: '+', label: 'Projects Completed' },
  { value: 8, suffix: '', label: 'Professional Certifications' },
  { value: 1, suffix: '', label: 'Frontend Internship' },
]

export default function About() {
  return (
    <section id="about" className="relative section-padding py-28 lg:py-36">
      <div className="container-max grid lg:grid-cols-[0.9fr_1.1fr] gap-16 lg:gap-20">
        <div className="flex flex-col gap-10">
          <SectionHeading
            eyebrow="About"
            title="Building modern, responsive web experiences."
            description="I'm a Frontend Developer and final-year B.Tech student passionate about building responsive, accessible, and visually appealing web applications using React, JavaScript, and modern UI technologies. I'm actively seeking full-time and freelance opportunities where I can contribute and continue growing as a developer."
          />

          <motion.div
            variants={staggerContainer(0.08)}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className="grid grid-cols-2 gap-4"
          >
            {QUICK_FACTS.map((fact) => (
              <motion.div key={fact.label} variants={fadeUp}>
                <GlassCard tilt={false} className="p-5">
                  <p className="text-xs font-mono uppercase tracking-widest text-muted">
                    {fact.label}
                  </p>
                  <p className="mt-2 text-ink font-display text-lg">
                    {fact.value}
                  </p>
                </GlassCard>
              </motion.div>
            ))}
          </motion.div>
        </div>

        <div className="flex flex-col gap-8">
          <motion.p
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className="text-muted text-lg leading-relaxed"
          >
           I enjoy transforming ideas into modern, responsive web applications. My focus is on writing clean code, creating intuitive user interfaces, and continuously learning new technologies to build better digital experiences.
          </motion.p>

          <div className="relative pl-8 border-l border-white/10 flex flex-col gap-10">
            {EDUCATION.map((item, i) => (
              <motion.div
                key={item.title}
                variants={fadeUp}
                custom={i * 0.1}
                initial="hidden"
                whileInView="show"
                viewport={viewportOnce}
                className="relative"
              >
                <span className="absolute -left-[calc(2rem+5px)] top-1 w-2.5 h-2.5 rounded-full bg-accent shadow-glow-cyan" />
                <p className="font-mono text-xs text-accent tracking-widest uppercase">
                  {item.year}
                </p>
                <h3 className="font-display text-xl text-ink mt-2">
                  {item.title}
                </h3>
                <p className="text-muted text-sm mt-1">{item.place}</p>
                <p className="text-muted text-sm mt-2 leading-relaxed">
                  {item.detail}
                </p>
              </motion.div>
            ))}

            <motion.div
              variants={fadeUp}
              custom={0.2}
              initial="hidden"
              whileInView="show"
              viewport={viewportOnce}
              className="flex items-start gap-3"
            >
              <FiCheckCircle className="text-accent mt-1 shrink-0" />
              <p className="text-muted text-sm leading-relaxed">
                Presently open to freelance engagements and full-time frontend
                roles — comfortable owning a feature end-to-end.
              </p>
            </motion.div>
          </div>

          <motion.div
            variants={staggerContainer(0.1)}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className="grid grid-cols-3 gap-6 pt-4 border-t border-white/5"
          >
            {STATS.map((stat) => (
              <motion.div key={stat.label} variants={fadeUp} className="flex flex-col gap-1">
                <span className="font-display text-3xl sm:text-4xl text-gradient">
                  <Counter value={stat.value} suffix={stat.suffix} />
                </span>
                <span className="text-xs text-muted uppercase tracking-wide leading-snug">
                  {stat.label}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
