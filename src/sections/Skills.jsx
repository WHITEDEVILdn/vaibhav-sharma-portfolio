import { motion } from 'framer-motion'
import SectionHeading from '../components/SectionHeading'
import { SKILLS } from '../constants/data'
import { fadeUp, staggerContainer, viewportOnce } from '../utils/motionVariants'

export default function Skills() {
  return (
    <section id="skills" className="relative section-padding py-28 lg:py-36">
      <div className="container-max flex flex-col gap-16">
        <SectionHeading
          eyebrow="Toolbox"
          title="Skills I bring to every build."
          description="Modern frontend technologies I use to build fast, responsive, accessible, and high-performance web applications."
        />

        <motion.div
          variants={staggerContainer(0.06)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5"
        >
          {SKILLS.map((skill, i) => (
            <motion.div
              key={skill.name}
              variants={fadeUp}
              custom={i * 0.02}
              whileHover={{ y: -8, transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] } }}
              className="group relative glass rounded-xl2 p-6 flex flex-col items-center justify-center gap-4 overflow-hidden"
            >
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background: `radial-gradient(circle at 50% 0%, ${skill.color}22, transparent 70%)`,
                }}
              />
              <motion.div
                whileHover={{ rotate: [0, -8, 8, 0], scale: 1.15 }}
                transition={{ duration: 0.5 }}
                className="relative z-10"
              >
                <skill.icon size={34} color={skill.color} />
              </motion.div>
              <p className="relative z-10 text-sm text-ink font-medium text-center">
                {skill.name}
              </p>

              {/* Proficiency bar reveals on hover */}
              <div className="relative z-10 w-full h-1 rounded-full bg-white/5 overflow-hidden">
                <motion.div
                  className="h-full rounded-full"
                  style={{ background: skill.color }}
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={viewportOnce}
                  transition={{ duration: 1, delay: i * 0.03, ease: [0.16, 1, 0.3, 1] }}
                />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
