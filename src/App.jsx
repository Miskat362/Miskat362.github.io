import { useState, useEffect } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import GalaxyBackground from './components/GalaxyBackground'
import ShootingStars from './components/ShootingStars'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Research from './components/Research'
import Certificates from './components/Certificates'
import CertificatesPage from './components/CertificatesPage'
import Experience from './components/Experience'
import Education from './components/Education'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  })

  // Determine current view from URL hash
  const [view, setView] = useState(() => {
    return window.location.hash.startsWith('#/certificates')
      ? 'certificates'
      : 'home'
  })

  // Synchronize view on hash changes or browser back/forward buttons
  useEffect(() => {
    const handleHashChange = () => {
      if (window.location.hash.startsWith('#/certificates')) {
        setView('certificates')
      } else {
        setView('home')
      }
    }

    window.addEventListener('hashchange', handleHashChange)
    window.addEventListener('popstate', handleHashChange)
    return () => {
      window.removeEventListener('hashchange', handleHashChange)
      window.removeEventListener('popstate', handleHashChange)
    }
  }, [])

  // Handle navbar link clicks across views
  const handleNavigate = (href) => {
    if (view === 'certificates') {
      setView('home')
      window.location.hash = href
      setTimeout(() => {
        const el = document.querySelector(href)
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' })
        } else if (href === '#home') {
          window.scrollTo({ top: 0, behavior: 'smooth' })
        }
      }, 50)
    } else {
      if (href === '#home') {
        window.scrollTo({ top: 0, behavior: 'smooth' })
        history.replaceState(null, null, ' ')
      } else {
        const el = document.querySelector(href)
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' })
          window.location.hash = href
        }
      }
    }
  }

  const openCertificatesPage = () => {
    window.location.hash = '#/certificates'
    setView('certificates')
  }

  const backToHome = () => {
    window.location.hash = '#certificates'
    setView('home')
    setTimeout(() => {
      const el = document.querySelector('#certificates')
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' })
      }
    }, 50)
  }

  return (
    <>
      <GalaxyBackground />

      {/* Scroll progress bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-gradient-to-r from-galaxy-cyan via-galaxy-pink to-galaxy-violet"
      />

      <Navbar
        onNavigate={handleNavigate}
        isCertificatesPage={view === 'certificates'}
      />

      {view === 'certificates' ? (
        <CertificatesPage onBack={backToHome} />
      ) : (
        <>
          <main className="relative z-10">
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Research />
            <Certificates onViewAll={openCertificatesPage} />
            <Experience />
            <Education />
            <Contact />
          </main>
          <Footer />
        </>
      )}

      {/* Foreground shooting stars — streak over the content, clicks pass through */}
      <ShootingStars count={10} />
    </>
  )
}
