import { motion } from 'framer-motion'
import { FiAward, FiArrowUpRight } from 'react-icons/fi'
import { FaAws, FaLinkedin } from 'react-icons/fa'
import { SiCisco, SiPaloaltonetworks } from 'react-icons/si'
import SectionHeading from '../components/SectionHeading'
import GlassCard from '../components/GlassCard'
import { CERTIFICATIONS } from '../constants/data'
import { fadeUp, staggerContainer, viewportOnce } from '../utils/motionVariants'

const credentials = {
  'AWS Cloud Quest: Cloud Practitioner': {
    icon: FaAws,
    color: '#FF9900',
    category: 'Cloud Computing',
    file: 'aws-cloud-quest.pdf',
  },
  'Python Essentials 1': {
    icon: SiCisco,
    color: '#00BCEB',
    category: 'Programming',
    file: 'python-essentials.pdf',
  },
  'AWS Academy Cloud Foundations': {
    icon: FaAws,
    color: '#FF9900',
    category: 'Cloud Computing',
    file: 'aws-cloud-foundations.pdf',
  },
  'Cybersecurity Foundation': {
    icon: SiPaloaltonetworks,
    color: '#FA582D',
    category: 'Cybersecurity',
    file: 'cybersecurity.pdf',
  },
  'DevOps Foundations: CI/CD': {
    icon: FaLinkedin,
    color: '#398FEF',
    category: 'DevOps',
    file: 'devops-cicd.pdf',
  },
}

export default function Certifications() {
  return (
    <section id="certifications" className="relative section-padding py-16 lg:py-24">
      <div className="container-max flex flex-col gap-12">
        <SectionHeading
          eyebrow="Professional Development"
          title="Certifications & credentials."
          description="Continuous learning across cloud computing, programming, cybersecurity and software engineering."
        />

        <motion.div
          variants={staggerContainer(0.08)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="grid sm:grid-cols-2 lg:grid-cols-6 gap-6"
        >
          {CERTIFICATIONS.map((cert, index) => {
            const meta = credentials[cert.title] || {}
            const Icon = meta.icon || FiAward

            return (
              <motion.div
                key={cert.title}
                variants={fadeUp}
                whileHover={{ y: -5 }}
                className={index < 3 ? 'lg:col-span-2' : 'lg:col-span-3'}
              >
                <GlassCard
                  glow="secondary"
                  className="p-6 h-full flex flex-col gap-4"
                >
                  <div className="flex items-center justify-between">
                    <div
                      className="w-14 h-14 rounded-xl flex items-center justify-center border"
                      style={{
                        color: meta.color,
                        backgroundColor: `${meta.color || '#818CF8'}12`,
                        borderColor: `${meta.color || '#818CF8'}35`,
                      }}
                    >
                      <Icon size={30} />
                    </div>

                    <FiAward size={22} className="text-highlight" />
                  </div>

                  <span className="text-xs font-mono uppercase tracking-widest text-accent">
                    {meta.category || 'Professional Development'}
                  </span>

                  <h3 className="font-display text-lg text-ink">
                    {cert.title}
                  </h3>

                  <p className="text-muted text-sm">
                    {cert.issuer}
                  </p>

                  <p className="font-mono text-xs text-accent mt-auto">
                    {cert.year}
                  </p>

                  {meta.file && (
                    <a
                      href={`${import.meta.env.BASE_URL}certificates/${meta.file}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between gap-2 pt-4 border-t border-white/10 text-sm text-ink hover:text-accent transition-colors"
                    >
                      View Certificate
                      <FiArrowUpRight size={17} />
                    </a>
                  )}
                </GlassCard>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
