import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import useLenis from './hooks/useLenis'
import AuroraBackground from './components/AuroraBackground'
import CustomCursor from './components/CustomCursor'
import Loader from './components/Loader'
import ScrollProgressBar from './components/ScrollProgressBar'
import Navbar from './components/Navbar'
import CommandPalette from './components/CommandPalette'
import Footer from './components/Footer'
import Hero from './sections/Hero'
import About from './sections/About'
import Skills from './sections/Skills'
import Projects from './sections/Projects'
import Experience from './sections/Experience'
import Certifications from './sections/Certifications'
import Contact from './sections/Contact'

export default function App() {
  const [loading, setLoading] = useState(true)
  const [paletteOpen, setPaletteOpen] = useState(false)

  useLenis()

  return (
    <>
      <Loader onComplete={() => setLoading(false)} />
      <AuroraBackground />
      <CustomCursor />
      <ScrollProgressBar />
      <CommandPalette open={paletteOpen} onClose={setPaletteOpen} />

      <AnimatePresence>
        {!loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <Navbar onOpenCommandPalette={() => setPaletteOpen(true)} />
            <main>
              <Hero />
              <Projects />
              <About />
              <Skills />
              <Experience />
              <Certifications />
              <Contact />
            </main>
            <Footer />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
