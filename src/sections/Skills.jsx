import { motion } from 'framer-motion'
import SectionHeading from '../components/SectionHeading'
import { SKILLS } from '../constants/data'
export default function Skills() {
 return <section id="skills" className="section-padding py-16 lg:py-24"><div className="container-max flex flex-col gap-10"><SectionHeading eyebrow="Technical toolkit" title="Technologies I work with." description="Tools and concepts applied across my software projects."/><div className="grid sm:grid-cols-2 gap-5">{SKILLS.map(group => <motion.article key={group.name} whileHover={{y:-3}} className="glass rounded-xl2 p-6"><h3 className="font-display text-xl text-ink mb-5">{group.name}</h3><div className="flex flex-wrap gap-2">{group.items.map(item=><span key={item} className="rounded-lg border border-white/10 px-3 py-2 text-sm text-muted">{item}</span>)}</div></motion.article>)}</div></div></section>
}
