import { motion } from 'framer-motion'
import { FiBriefcase, FiArrowUpRight } from 'react-icons/fi'
import SectionHeading from '../components/SectionHeading'
import GlassCard from '../components/GlassCard'
import { EXPERIENCE } from '../constants/data'
import { fadeUp, viewportOnce } from '../utils/motionVariants'

export default function Experience() {
  return (
    <section id="experience" className="relative section-padding py-16 lg:py-24">
      <div className="container-max flex flex-col gap-12">
        <SectionHeading
          eyebrow="Experience"
          title="Hands-on Development Experience"
        />

        <div className="relative max-w-4xl">
          <div className="absolute left-[11px] top-2 bottom-2 w-px bg-gradient-to-b from-primary via-secondary to-transparent" />

          <div className="flex flex-col gap-10">
            {EXPERIENCE.map((item, i) => {
              const isQHR = /qhr/i.test(item.place || '')

              return (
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

                  <GlassCard tilt={false} className="p-6 sm:p-8">
                    <div className="flex items-center justify-between gap-4 mb-5">
                      <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center">
                        <FiBriefcase size={24} className="text-accent" />
                      </div>

                      {isQHR && (
                        <span className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs">
                          Completed
                        </span>
                      )}
                    </div>

                    <p className="font-mono text-xs text-accent tracking-widest uppercase">
                      {isQHR ? '20 June - 20 August 2025' : item.year}
                    </p>

                    <h3 className="font-display text-xl text-ink mt-2">
                      {isQHR ? 'Frontend Development Intern' : item.title}
                    </h3>

                    <p className="text-muted text-sm mt-1">
                      {item.place}
                    </p>

                    {isQHR ? (
                      <>
                        <p className="text-muted text-sm mt-4 leading-relaxed">
                          Completed an eight-week summer internship focused on responsive website design and frontend development.
                        </p>

                        <ul className="list-disc pl-5 mt-4 space-y-2 text-muted text-sm leading-relaxed">
                          <li>Worked on a Responsive Website Design project.</li>
                          <li>Applied HTML, CSS and JavaScript in practical web development.</li>
                          <li>Developed practical skills in responsive layouts and website design.</li>
                        </ul>
                      </>
                    ) : (
                      <p className="text-muted text-sm mt-3 leading-relaxed">
                        {item.detail}
                      </p>
                    )}

                    <div className="flex flex-wrap gap-2 mt-5">
                      {(isQHR
                        ? ['HTML5', 'CSS3', 'JavaScript', 'Responsive Web Design']
                        : item.stack
                      ).map((s) => (
                        <span
                          key={s}
                          className="px-3 py-1.5 rounded-full bg-white/5 text-xs text-muted font-mono"
                        >
                          {s}
                        </span>
                      ))}
                    </div>

                    {isQHR && (
                      <a
                        href={`${import.meta.env.BASE_URL}certificates/qhr-internship.pdf`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between gap-3 mt-6 pt-4 border-t border-white/10 text-sm text-ink hover:text-accent transition-colors"
                      >
                        View Internship Certificate
                        <FiArrowUpRight size={18} />
                      </a>
                    )}
                  </GlassCard>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
