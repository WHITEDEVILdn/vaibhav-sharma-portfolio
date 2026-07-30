import { useState } from 'react'
import { motion } from 'framer-motion'
import { FiSend, FiMail, FiPhone } from 'react-icons/fi'
import { FaWhatsapp } from 'react-icons/fa'
import SectionHeading from '../components/SectionHeading'
import GlassCard from '../components/GlassCard'
import MagneticButton from '../components/MagneticButton'
import { PROFILE } from '../constants/data'
import { fadeUp, viewportOnce } from '../utils/motionVariants'

const CONTACT_CHANNELS = [
  {
    label: 'Email',
    value: PROFILE.email,
    href: `mailto:${PROFILE.email}`,
    icon: FiMail,
  },
  {
    label: 'Phone',
    value: PROFILE.phone,
    href: `tel:${PROFILE.phone}`,
    icon: FiPhone,
  },
  {
    label: 'WhatsApp',
    value: 'Chat instantly',
    href: `https://wa.me/${PROFILE.phone.replace(/[^\d]/g, '')}`,
    icon: FaWhatsapp,
  },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  function handleChange(e) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    const subject = encodeURIComponent(`Project inquiry from ${form.name || 'your website'}`)
    const body = encodeURIComponent(
      `${form.message}\n\n— ${form.name} (${form.email})`
    )
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`
  }

  return (
    <section id="contact" className="relative section-padding py-28 lg:py-36">
      <div className="container-max grid lg:grid-cols-[0.9fr_1.1fr] gap-16">
        <div className="flex flex-col gap-10">
          <SectionHeading
            eyebrow="Contact"
            title="Have a project in mind?"
            description="Whether it's a full product build or a single polished interface — tell me what you're working on."
          />

          <div className="flex flex-col gap-4">
            {CONTACT_CHANNELS.map((channel) => (
              <a
                key={channel.label}
                href={channel.href}
                target={channel.href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                data-cursor-hover
                className="group flex items-center gap-4 p-4 rounded-xl2 glass hover:shadow-glow transition-shadow"
              >
                <span className="w-11 h-11 rounded-full bg-white/5 flex items-center justify-center text-accent">
                  <channel.icon size={18} />
                </span>
                <span>
                  <span className="block text-xs font-mono uppercase tracking-widest text-muted">
                    {channel.label}
                  </span>
                  <span className="block text-ink text-sm group-hover:text-accent transition-colors">
                    {channel.value}
                  </span>
                </span>
              </a>
            ))}
          </div>
        </div>

        <motion.form
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          onSubmit={handleSubmit}
        >
          <GlassCard tilt={false} className="p-8 flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <label htmlFor="name" className="text-xs font-mono uppercase tracking-widest text-muted">
                Name
              </label>
              <input
                id="name"
                name="name"
                required
                value={form.name}
                onChange={handleChange}
                placeholder="Your name"
                className="bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-ink placeholder:text-muted/60 outline-none focus:border-accent transition-colors"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="email" className="text-xs font-mono uppercase tracking-widest text-muted">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={form.email}
                onChange={handleChange}
                placeholder="you@company.com"
                className="bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-ink placeholder:text-muted/60 outline-none focus:border-accent transition-colors"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="message" className="text-xs font-mono uppercase tracking-widest text-muted">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                value={form.message}
                onChange={handleChange}
                placeholder="Tell me about your project…"
                className="bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-ink placeholder:text-muted/60 outline-none focus:border-accent transition-colors resize-none"
              />
            </div>

            <MagneticButton
              as="button"
              type="submit"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-gradient-to-r from-primary to-secondary text-white text-sm font-medium shadow-glow hover:opacity-90 transition-opacity w-full"
            >
              Send Message <FiSend size={15} />
            </MagneticButton>
          </GlassCard>
        </motion.form>
      </div>
    </section>
  )
}
