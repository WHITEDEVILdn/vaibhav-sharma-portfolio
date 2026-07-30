import { motion } from 'framer-motion'
import { FiArrowUpRight, FiGithub } from 'react-icons/fi'
import SectionHeading from '../components/SectionHeading'
import GlassCard from '../components/GlassCard'
import { PROJECTS } from '../constants/data'
import { fadeUp, viewportOnce } from '../utils/motionVariants'

function ProjectShot({ project }) {
  return (
    <div className="relative w-full aspect-[3/2] rounded-xl overflow-hidden glass flex items-center justify-center">
      {/* Ambient fill behind the image so letterboxing never looks empty */}
      <div
        className="absolute inset-0 opacity-60"
        style={{
          background:
            'linear-gradient(135deg, rgba(59,130,246,0.18), rgba(139,92,246,0.14) 50%, rgba(34,211,238,0.12))',
        }}
      />
      <img
        src={project.image}
        alt={`${project.title} preview`}
        loading="lazy"
        className="relative w-full h-full object-contain transition-transform duration-700 ease-out group-hover:scale-[1.03]"
      />
    </div>
  )
}

function FeaturedProject({ project, index }) {
  const reversed = index % 2 === 1
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      className={`grid lg:grid-cols-2 gap-8 lg:gap-14 items-center ${
        reversed ? 'lg:[&>*:first-child]:order-2' : ''
      }`}
    >
      <GlassCard tilt className="p-3 group">
        <ProjectShot project={project} />
      </GlassCard>

      <div className="flex flex-col gap-5">
        <span className="font-mono text-xs text-accent tracking-widest uppercase">
          Featured · {project.year}
        </span>
        <h3 className="font-display text-2xl sm:text-3xl text-ink">
          {project.title}
        </h3>
        <p className="text-muted text-sm uppercase tracking-wide">{project.tagline}</p>
        <p className="text-muted leading-relaxed">{project.description}</p>

        <div className="flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <span
              key={t}
              className="px-3 py-1 rounded-full glass text-xs text-muted font-mono"
            >
              {t}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-4 pt-2">
          <a
            href={project.links.live}
            data-cursor-hover
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-primary to-secondary text-white text-sm font-medium shadow-glow hover:opacity-90 transition-opacity"
          >
            Learn More <FiArrowUpRight />
          </a>
          <a
            href={project.links.github}
            data-cursor-hover
            aria-label={`${project.title} on GitHub`}
            className="w-10 h-10 flex items-center justify-center rounded-full glass text-muted hover:text-ink transition-colors"
          >
            <FiGithub />
          </a>
        </div>
      </div>
    </motion.div>
  )
}

function CompactProject({ project }) {
  return (
    <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={viewportOnce}>
      <GlassCard className="p-0 h-full flex flex-col gap-0 group overflow-hidden">
        <ProjectShot project={project} />
        <div className="p-6 flex flex-col gap-4 flex-1">
          <div className="flex items-start justify-between">
            <span className="font-mono text-xs text-muted">{project.year}</span>
            <a
              href={project.links.github}
              data-cursor-hover
              aria-label={`${project.title} on GitHub`}
              className="text-muted group-hover:text-ink transition-colors"
            >
              <FiGithub size={16} />
            </a>
          </div>
          <h3 className="font-display text-xl text-ink">{project.title}</h3>
          <p className="text-muted text-sm leading-relaxed flex-1">
            {project.description}
          </p>
          <div className="flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <span
                key={t}
                className="px-2.5 py-1 rounded-full bg-white/5 text-[11px] text-muted font-mono"
              >
                {t}
              </span>
            ))}
          </div>
          <a
            href={project.links.live}
            data-cursor-hover
            className="inline-flex items-center gap-1.5 text-sm text-accent font-medium mt-1"
          >
            View project <FiArrowUpRight size={14} />
          </a>
        </div>
      </GlassCard>
    </motion.div>
  )
}

export default function Projects() {
  const featured = PROJECTS.filter((p) => p.featured)
  const rest = PROJECTS.filter((p) => !p.featured)

  return (
    <section id="projects" className="relative section-padding py-28 lg:py-36">
      <div className="container-max flex flex-col gap-20">
        <SectionHeading
          eyebrow="Selected Work"
          title="Projects built to solve real problems."
          description="A mix of client-facing platforms and concept builds — each one designed as a complete product, not just a demo."
        />

        <div className="flex flex-col gap-24">
          {featured.map((project, i) => (
            <FeaturedProject project={project} index={i} key={project.id} />
          ))}
        </div>

        {rest.length > 0 && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {rest.map((project) => (
              <CompactProject project={project} key={project.id} />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
