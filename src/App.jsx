import { motion, useScroll, useSpring } from 'framer-motion'
import GalaxyBackground from './components/GalaxyBackground'
import ShootingStars from './components/ShootingStars'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Research from './components/Research'
import Experience from './components/Experience'
import Education from './components/Education'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 })

  return (
    <>
      <GalaxyBackground />

      {/* Scroll progress bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-gradient-to-r from-galaxy-cyan via-galaxy-pink to-galaxy-violet"
      />

      <Navbar />

      <main className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Research />
        <Experience />
        <Education />
        <Contact />
      </main>

      <Footer />

      {/* Foreground shooting stars — streak over the content, clicks pass through */}
      <ShootingStars count={10} />
    </>
  )
}
