import { SiVercel, SiRender } from 'react-icons/si'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { FiArrowUpRight, FiGithub, FiCode } from 'react-icons/fi'
import SectionHeading from '../components/SectionHeading'
import { PROJECTS } from '../constants/data'

const categories = [
  'All',
  'AI',
  'Full-stack',
  'Analytics',
  'IoT',
  'Frontend',
]

function ProjectCard({ project, compact = false }) {
  const isMajor = project.id === 'smart-gloves' || project.majorProject

  const liveUrl = project.links?.live || ''

  const hosting = liveUrl.includes('.vercel.app')
    ? { name: 'Vercel', icon: SiVercel }
    : liveUrl.includes('.onrender.com')
      ? { name: 'Render', icon: SiRender }
      : null

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3 }}
      className="glass rounded-xl2 overflow-hidden flex flex-col"
    >
      <div className="relative aspect-[16/9] bg-white/5 overflow-hidden flex items-center justify-center">
        {project.image ? (
          <img
            src={project.image}
            alt={`${project.title} preview`}
            loading="lazy"
            className="w-full h-full object-contain"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center gap-4 bg-gradient-to-br from-primary/20 to-secondary/10">
            <FiCode size={42} className="text-accent" />
            <span className="font-display text-xl text-ink text-center px-4">
              {project.title}
            </span>
          </div>
        )}

                {hosting && (
          <a
            href={liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            title={`View application hosted on ${hosting.name}`}
            className="absolute top-3 right-3 flex items-center gap-2 rounded-full bg-slate-950/90 border border-white/20 px-3 py-1.5 text-xs font-medium text-white hover:border-cyan-400/60 transition-all duration-300"
          >
            <hosting.icon size={14} />
            {hosting.name}
          </a>
        )}

        {isMajor && (
          <span className="absolute top-3 left-3 rounded-full bg-slate-950/90 border border-cyan-400/30 px-3 py-1.5 text-xs font-medium text-cyan-300">
            College Major Project
          </span>
        )}
      </div>

      <div className={`${compact ? 'p-5' : 'p-6'} flex flex-col gap-4 flex-1`}>
        <span className="text-xs font-mono text-accent uppercase tracking-widest">
          {project.category} / {project.year}
        </span>

        <h3 className={`font-display text-ink ${compact ? 'text-xl' : 'text-2xl'}`}>
          {project.title}
        </h3>

        {project.tagline && (
          <p className="text-sm font-medium text-accent">
            {project.tagline}
          </p>
        )}

        <p className="text-muted text-sm leading-relaxed flex-1">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2">
          {(project.tech || []).map(t => (
            <span
              key={t}
              className="rounded-full bg-white/5 px-3 py-1 text-xs text-muted"
            >
              {t}
            </span>
          ))}
        </div>

        {(project.links?.github && project.links.github !== '#' ||
          project.links?.live && project.links.live !== '#') && (
          <div className="flex flex-wrap gap-4 pt-3 border-t border-white/10">
            {project.links?.github && project.links.github !== '#' && (
              <a
                href={project.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-ink hover:text-accent transition-colors"
              >
                <FiGithub /> Source code
              </a>
            )}

            {project.links?.live && project.links.live !== '#' && (
              <a
                href={project.links.live}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-accent"
              >
                {project.links.liveLabel || 'Live demo'}
                <FiArrowUpRight />
              </a>
            )}
          </div>
        )}
      </div>
    </motion.article>
  )
}

export default function Projects() {
  const [filter, setFilter] = useState('All')

  const projects = PROJECTS.filter(
    p => filter === 'All' || p.category === filter
  )

  const featured = projects.filter(p => p.featured)
  const additional = projects.filter(p => !p.featured)

  return (
    <section id="projects" className="section-padding py-16 lg:py-24">
      <div className="container-max flex flex-col gap-10">

        <SectionHeading
          eyebrow="Selected engineering work"
          title="From ideas to working systems."
          description="Explore my software, AI, analytics and embedded systems projects."
        />

        <div className="flex flex-wrap gap-2" aria-label="Filter projects">
          {categories.map(c => (
            <button
              key={c}
              aria-pressed={filter === c}
              onClick={() => setFilter(c)}
              className={`rounded-full px-4 py-2 text-sm border transition-colors ${
                filter === c
                  ? 'bg-primary text-white border-primary'
                  : 'glass text-muted border-white/10'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        {featured.length > 0 && (
          <div className="flex flex-col gap-6">
            <div>
              <h3 className="font-display text-3xl text-ink">
                Featured Projects
              </h3>
              <p className="text-muted text-sm mt-2">
                Selected projects across software engineering, applied AI and embedded systems.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {featured.map(project => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </div>
        )}

        {additional.length > 0 && (
          <div className="flex flex-col gap-6 pt-10 border-t border-white/10">
            <div>
              <h3 className="font-display text-3xl text-ink">
                Additional Projects
              </h3>
              <p className="text-muted text-sm mt-2">
                More work exploring analytics, web development and interactive experiences.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {additional.map(project => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  compact
                />
              ))}
            </div>
          </div>
        )}

      </div>
    </section>
  )
}

