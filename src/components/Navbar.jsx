import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { profile } from '../data/content'

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Research', href: '#research' },
  { label: 'Certificates', href: '#certificates' },
  { label: 'Experience', href: '#experience' },
  { label: 'Education', href: '#education' },
]

const sectionIds = navLinks.map((item) => item.href.slice(1))

export default function Navbar({ onNavigate, isCertificatesPage = false }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')
  const pendingHref = useRef(null)
  const reduce = useReducedMotion()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  // Scroll-spy: a quiet accent underline marks the section in view. On the
  // archive, the Certificates link carries aria-current="page" instead.
  useEffect(() => {
    if (isCertificatesPage) {
      setActiveSection('')
      return
    }

    const update = () => {
      const probe = window.scrollY + 120
      let current = ''
      for (const id of [...sectionIds, 'contact']) {
        const el = document.getElementById(id)
        if (!el) continue
        const top = el.getBoundingClientRect().top + window.scrollY
        if (top <= probe) current = id
      }
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 8
      ) {
        current = 'contact'
      }
      setActiveSection(current)
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [isCertificatesPage])

  // On mobile, let the menu finish closing before navigating. Starting a
  // smooth scroll while the exit animation is still resizing the header can
  // cancel the scroll in Chrome, leaving the URL changed but the page at the
  // top. The pending href is handed to AnimatePresence's onExitComplete.
  const handleLinkClick = (e, href) => {
    if (!onNavigate) return
    e.preventDefault()
    if (open) {
      pendingHref.current = href
      setOpen(false)
    } else {
      onNavigate(href)
    }
  }

  const solid = scrolled || open

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-200 ${
        solid ? 'border-b border-rule bg-paper' : 'border-b border-transparent'
      }`}
    >
      <nav className="mx-auto flex h-16 w-full max-w-[1120px] items-center justify-between gap-6 px-5 sm:px-8">
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, '#home')}
          className="inline-flex min-h-[44px] items-center whitespace-nowrap font-display text-[1.0625rem] leading-none tracking-tight text-ink"
        >
          {profile.name}
        </a>

        <ul className="hidden items-center gap-6 lg:flex lg:gap-7">
          {navLinks.map((item) => {
            const current = isCertificatesPage
              ? item.href === '#certificates'
              : activeSection === item.href.slice(1)

            return (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.href)}
                  aria-current={
                    current
                      ? isCertificatesPage
                        ? 'page'
                        : 'location'
                      : undefined
                  }
                  className={`group relative inline-flex min-h-[44px] items-center text-[13px] transition-colors duration-150 hover:text-ink ${
                    current ? 'text-ink' : 'text-ink-muted'
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute inset-x-0 bottom-2 h-px bg-accent transition-[width] duration-150 ${
                      current ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                  />
                </a>
              </li>
            )
          })}
        </ul>

        <div className="flex items-center gap-4">
          <a
            href="#contact"
            onClick={(e) => handleLinkClick(e, '#contact')}
            aria-current={
              !isCertificatesPage && activeSection === 'contact'
                ? 'location'
                : undefined
            }
            className="group relative hidden min-h-[44px] items-center text-[13px] font-medium text-ink lg:inline-flex"
          >
            Get in touch
            <span
              className={`absolute inset-x-0 bottom-2 h-px bg-accent transition-[width] duration-150 ${
                !isCertificatesPage && activeSection === 'contact'
                  ? 'w-full'
                  : 'w-0 group-hover:w-full'
              }`}
            />
          </a>

          <button
            type="button"
            onClick={() => {
              pendingHref.current = null
              setOpen((v) => !v)
            }}
            aria-expanded={open}
            aria-controls="mobile-nav"
            className="inline-flex h-11 items-center text-[13px] font-medium text-ink lg:hidden"
          >
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
      </nav>

      <AnimatePresence
        onExitComplete={() => {
          const href = pendingHref.current
          if (!href || !onNavigate) return
          pendingHref.current = null
          onNavigate(href)
        }}
      >
        {open && (
          <motion.div
            id="mobile-nav"
            initial={reduce ? false : { height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={reduce ? undefined : { height: 0, opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.22, ease: [0.2, 0.6, 0.2, 1] }}
            className="overflow-hidden border-t border-rule bg-paper lg:hidden"
          >
            <ul className="mx-auto w-full max-w-[1120px] px-5 py-2 sm:px-8">
              {navLinks.map((item) => {
                const current = isCertificatesPage
                  ? item.href === '#certificates'
                  : activeSection === item.href.slice(1)

                return (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={(e) => handleLinkClick(e, item.href)}
                      aria-current={
                        current
                          ? isCertificatesPage
                            ? 'page'
                            : 'location'
                          : undefined
                      }
                      className={`block py-3 text-base transition-colors hover:text-ink ${
                        current ? 'text-ink' : 'text-ink-secondary'
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                )
              })}
              <li className="border-t border-rule py-4">
                <a
                  href="#contact"
                  onClick={(e) => handleLinkClick(e, '#contact')}
                  className="inline-flex min-h-[44px] w-full items-center justify-center bg-ink px-4 py-2.5 text-center text-sm font-medium text-paper"
                >
                  Get in touch
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
