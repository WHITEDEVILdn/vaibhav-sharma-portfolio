import { motion } from 'framer-motion'
import { FiAward } from 'react-icons/fi'
import SectionHeading from '../components/SectionHeading'
import GlassCard from '../components/GlassCard'
import { CERTIFICATIONS } from '../constants/data'
import { fadeUp, staggerContainer, viewportOnce } from '../utils/motionVariants'

export default function Certifications() {
  return (
    <section id="certifications" className="relative section-padding py-28 lg:py-36">
      <div className="container-max flex flex-col gap-16">
        <SectionHeading
          eyebrow="Credentials"
          title="Certifications & milestones."
        />

        <motion.div
          variants={staggerContainer(0.08)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {CERTIFICATIONS.map((cert) => (
            <motion.div key={cert.title} variants={fadeUp}>
              <GlassCard glow="secondary" className="p-6 h-full flex flex-col gap-4">
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-primary/30 to-secondary/30 flex items-center justify-center">
                  <FiAward className="text-highlight" size={20} />
                </div>
                <h3 className="font-display text-lg text-ink">{cert.title}</h3>
                <p className="text-muted text-sm">{cert.issuer}</p>
                <p className="font-mono text-xs text-accent mt-auto">{cert.year}</p>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
