import { useState, useEffect } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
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
import MarginThread from './components/MarginThread'

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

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
  const [sketchOn, setSketchOn] = useState(true)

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

  // Route title: the archive is its own page, not just a view.
  useEffect(() => {
    document.title =
      view === 'certificates'
        ? 'Certificates — Miskat Ahmmed'
        : 'Miskat Ahmmed — Researcher & AI/ML Engineer'
  }, [view])

  // Landing on a section URL (/#projects) should open at that section.
  // Waits for fonts so the target's offset is the final one.
  useEffect(() => {
    const hash = window.location.hash
    if (!hash || hash.startsWith('#/')) return
    let cancelled = false
    const jump = () => {
      if (cancelled) return
      const el = document.querySelector(hash)
      if (el) el.scrollIntoView({ behavior: 'instant', block: 'start' })
    }
    document.fonts.ready.then(() => requestAnimationFrame(jump))
    return () => {
      cancelled = true
    }
  }, [view])

  // Handle navbar link clicks across views
  const handleNavigate = (href) => {
    if (view === 'certificates') {
      setView('home')
      window.location.hash = href
      setTimeout(() => {
        const el = document.querySelector(href)
        if (el) {
          el.scrollIntoView({
            behavior: prefersReducedMotion() ? 'auto' : 'smooth',
          })
        } else if (href === '#home') {
          window.scrollTo({
            top: 0,
            behavior: prefersReducedMotion() ? 'auto' : 'smooth',
          })
        }
      }, 50)
    } else {
      if (href === '#home') {
        window.scrollTo({
          top: 0,
          behavior: prefersReducedMotion() ? 'auto' : 'smooth',
        })
        history.replaceState(null, null, ' ')
      } else {
        const el = document.querySelector(href)
        if (el) {
          el.scrollIntoView({
            behavior: prefersReducedMotion() ? 'auto' : 'smooth',
          })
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
        el.scrollIntoView({
          behavior: prefersReducedMotion() ? 'auto' : 'smooth',
        })
        const heading = el.querySelector('h2')
        if (heading instanceof HTMLElement) {
          heading.focus({ preventScroll: true })
        }
      }
    }, 50)
  }

  const skipToContent = (e) => {
    e.preventDefault()
    const main = document.getElementById('main')
    if (!main) return
    main.focus({ preventScroll: true })
    main.scrollIntoView({
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
      block: 'start',
    })
  }

  return (
    <>
      <a
        href="#main"
        onClick={skipToContent}
        className="fixed left-4 top-4 z-[70] -translate-y-24 bg-paper px-4 py-2.5 text-sm font-medium text-ink focus:translate-y-0 focus:outline focus:outline-1 focus:outline-ink"
      >
        Skip to content
      </a>

      {/* Reading progress: one hairline, no gradient. */}
      <motion.div
        style={{ scaleX }}
        className="fixed inset-x-0 top-0 z-[60] h-px origin-left bg-ink"
      />

      <Navbar
        onNavigate={handleNavigate}
        isCertificatesPage={view === 'certificates'}
      />

      {view === 'certificates' ? (
        <CertificatesPage onBack={backToHome} />
      ) : (
        <>
          <div className="relative">
            {sketchOn && <MarginThread />}
            <main id="main" tabIndex={-1} className="relative z-10 focus:outline-none">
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
          </div>
          <Footer
            sketchOn={sketchOn}
            onToggleSketch={() => setSketchOn((value) => !value)}
          />
        </>
      )}
    </>
  )
}
