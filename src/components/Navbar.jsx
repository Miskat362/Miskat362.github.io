import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { profile } from '../data/content'

// Clean, professional navigation links without redundant Home/Contact
const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Research', href: '#research' },
  { label: 'Certificates', href: '#certificates' },
  { label: 'Journey', href: '#journey' },
  { label: 'Education', href: '#education' },
]

export default function Navbar({ onNavigate }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleLinkClick = (e, href) => {
    if (onNavigate) {
      e.preventDefault()
      onNavigate(href)
    }
    setOpen(false)
  }

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? 'py-2' : 'py-4'
      }`}
    >
      <nav
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-2xl px-5 py-3 transition-all duration-300 ${
          scrolled ? 'glass mx-4 shadow-glow md:mx-auto' : 'bg-transparent'
        }`}
      >
        {/* Brand / Logo (Takes to Home/Top) */}
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, '#home')}
          className="group flex items-center gap-2.5 font-display text-lg font-bold"
        >
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-galaxy-cyan to-galaxy-violet text-sm font-bold text-white shadow-glow transition-transform group-hover:scale-105">
            M
          </span>
          <span className="text-ink transition-colors group-hover:text-galaxy-cyan">
            {profile.firstName}
          </span>
        </a>

        {/* Desktop Navigation Links (Clean, direct & stable) */}
        <ul className="hidden items-center gap-0.5 lg:gap-1.5 md:flex">
          {navLinks.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.href)}
                className="rounded-lg px-3 py-1.5 font-medium text-xs lg:text-sm text-mist/70 transition-all hover:bg-ink/5 hover:text-ink"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA Button (Links to Contact) */}
        <a
          href="#contact"
          onClick={(e) => handleLinkClick(e, '#contact')}
          className="hidden rounded-full bg-gradient-to-r from-galaxy-violet to-galaxy-cyan px-5 py-2 text-sm font-semibold text-white shadow-glow transition-transform hover:scale-105 active:scale-95 md:inline-block"
        >
          Let's talk
        </a>

        {/* Mobile toggle */}
        <button
          type="button"
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
          className="grid h-10 w-10 place-items-center rounded-lg glass md:hidden"
        >
          <div className="space-y-1.5">
            <span
              className={`block h-0.5 w-5 bg-ink transition ${
                open ? 'translate-y-2 rotate-45' : ''
              }`}
            />
            <span
              className={`block h-0.5 w-5 bg-ink transition ${
                open ? 'opacity-0' : ''
              }`}
            />
            <span
              className={`block h-0.5 w-5 bg-ink transition ${
                open ? '-translate-y-2 -rotate-45' : ''
              }`}
            />
          </div>
        </button>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mx-4 mt-2 overflow-hidden rounded-2xl glass md:hidden border border-line/10 bg-[#070214]/95 p-2 backdrop-blur-xl"
          >
            {navLinks.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.href)}
                  className="block rounded-lg px-4 py-2.5 text-sm text-mist/80 transition hover:bg-ink/10 hover:text-ink font-medium"
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li className="mt-2 border-t border-line/10 pt-2 px-2">
              <a
                href="#contact"
                onClick={(e) => handleLinkClick(e, '#contact')}
                className="block text-center rounded-xl bg-gradient-to-r from-galaxy-violet to-galaxy-cyan px-4 py-2.5 text-sm font-semibold text-white shadow-glow"
              >
                Let's talk
              </a>
            </li>
          </motion.ul>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
