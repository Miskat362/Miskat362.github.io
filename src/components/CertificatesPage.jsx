import { useState, useMemo, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { certificates } from '../data/content'
import CertificateModal from './CertificateModal'
import Footer from './Footer'

const categoryStyles = {
  Conference: {
    badge: 'text-galaxy-cyan border-galaxy-cyan/40 bg-galaxy-cyan/10',
    dot: 'bg-galaxy-cyan',
    glow: 'from-galaxy-cyan/20 to-transparent',
  },
  'Competitions & Industry': {
    badge: 'text-galaxy-pink border-galaxy-pink/40 bg-galaxy-pink/10',
    dot: 'bg-galaxy-pink',
    glow: 'from-galaxy-pink/20 to-transparent',
  },
  Anthropic: {
    badge: 'text-amber-300 border-amber-400/40 bg-amber-400/10',
    dot: 'bg-amber-400',
    glow: 'from-amber-400/20 to-transparent',
  },
  Microsoft: {
    badge: 'text-sky-300 border-sky-400/40 bg-sky-400/10',
    dot: 'bg-sky-400',
    glow: 'from-sky-400/20 to-transparent',
  },
}

const defaultStyle = {
  badge: 'text-galaxy-violet border-galaxy-violet/40 bg-galaxy-violet/10',
  dot: 'bg-galaxy-violet',
  glow: 'from-galaxy-violet/20 to-transparent',
}

export default function CertificatesPage({ onBack }) {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [activeCertIndex, setActiveCertIndex] = useState(null)

  // Dynamically derive unique categories from certificates data
  const categories = useMemo(() => {
    const unique = Array.from(new Set(certificates.map((c) => c.category).filter(Boolean)))
    return ['All', ...unique]
  }, [])

  // Scroll to top when page mounts
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  // Filter while strictly maintaining the predefined order
  const filteredCerts = useMemo(() => {
    return certificates.filter((c) => {
      const matchCat =
        selectedCategory === 'All' || c.category === selectedCategory
      const query = searchQuery.trim().toLowerCase()
      if (!query) return matchCat
      const matchText =
        c.title.toLowerCase().includes(query) ||
        c.issuer.toLowerCase().includes(query) ||
        c.description.toLowerCase().includes(query) ||
        c.category.toLowerCase().includes(query)
      return matchCat && matchText
    })
  }, [selectedCategory, searchQuery])

  const activeCert =
    activeCertIndex !== null ? filteredCerts[activeCertIndex] : null

  return (
    <div className="relative min-h-screen">
      {/* Main page content with generous top padding to clear the fixed navbar */}
      <main className="mx-auto max-w-6xl px-6 pt-28 pb-20 md:pt-36">
        {/* Single, clearly visible Back to Portfolio button */}
        <div className="mb-8">
          <button
            type="button"
            onClick={onBack}
            className="group inline-flex items-center gap-2 rounded-full glass px-4 py-2 font-mono text-xs font-semibold text-ink transition hover:bg-ink/10 hover:shadow-glow border border-line/10"
          >
            <svg
              className="h-4 w-4 transition-transform group-hover:-translate-x-1"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M10 19l-7-7m0 0l7-7m-7 7h18"
              />
            </svg>
            <span>Back to Portfolio</span>
          </button>
        </div>

        {/* Page Heading */}
        <div className="mb-12 text-center">
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.3em] text-galaxy-cyan">
            Credentials & Accreditations
          </p>
          <h1 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl md:text-5xl">
            All Verified Certificates
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-mist/70 sm:text-base">
            Complete record of certifications, international conference presentations,
            and specialized training from ECCT 2026, Solvio, NetCom, AI-CERTS, Anthropic, and Microsoft.
          </p>
          <div className="mx-auto mt-6 h-px w-24 bg-gradient-to-r from-transparent via-galaxy-pink to-transparent" />
        </div>

        {/* Filter controls: Categories & Search */}
        <div className="mb-10 space-y-4">
          {/* Categories */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {categories.map((cat) => {
              const count =
                cat === 'All'
                  ? certificates.length
                  : certificates.filter((c) => c.category === cat).length
              const isActive = selectedCategory === cat

              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(cat)
                    setActiveCertIndex(null)
                  }}
                  className={`relative rounded-full px-4 py-2 font-mono text-xs font-medium transition-all ${
                    isActive
                      ? 'bg-gradient-to-r from-galaxy-cyan/20 to-galaxy-violet/20 text-ink shadow-glow border border-galaxy-cyan/40'
                      : 'glass text-mist/70 hover:text-ink hover:bg-ink/5 border border-line/10'
                  }`}
                >
                  <span>{cat}</span>
                  <span
                    className={`ml-2 rounded-full px-1.5 py-0.5 text-[10px] ${
                      isActive
                        ? 'bg-galaxy-cyan/30 text-galaxy-cyan font-bold'
                        : 'bg-ink/10 text-mist/60'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              )
            })}
          </div>

          {/* Search bar */}
          <div className="mx-auto max-w-md">
            <div className="relative flex items-center">
              <svg
                className="pointer-events-none absolute left-3.5 h-4 w-4 text-mist/40"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 1010.5 18a7.5 7.5 0 006.15-3.35z"
                />
              </svg>
              <input
                type="text"
                placeholder="Search certificates by title or issuer..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-full glass border border-line/10 py-2.5 pl-10 pr-10 font-mono text-xs text-ink placeholder:text-mist/40 focus:border-galaxy-cyan/50 focus:outline-none focus:ring-1 focus:ring-galaxy-cyan/50"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 text-mist/50 hover:text-ink"
                  title="Clear search"
                >
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Results count if filtering */}
        {(selectedCategory !== 'All' || searchQuery) && (
          <p className="mb-6 text-center font-mono text-xs text-mist/60">
            Showing {filteredCerts.length} of {certificates.length} certificates
          </p>
        )}

        {/* Certificates Grid */}
        {filteredCerts.length === 0 ? (
          <div className="py-20 text-center glass rounded-3xl p-8 border border-line/10">
            <p className="font-mono text-sm text-mist/70">
              No certificates found matching your criteria.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All')
                setSearchQuery('')
              }}
              className="mt-4 rounded-full glass px-4 py-2 font-mono text-xs text-galaxy-cyan hover:bg-galaxy-cyan/10"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence>
              {filteredCerts.map((cert, index) => {
                const style = categoryStyles[cert.category] || defaultStyle

                return (
                  <motion.article
                    layout
                    key={cert.title + cert.image}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.35, delay: (index % 6) * 0.04 }}
                    whileHover={{ y: -6 }}
                    onClick={() => setActiveCertIndex(index)}
                    className="group relative flex cursor-pointer flex-col overflow-hidden rounded-3xl glass glow-border p-5 text-left transition-all"
                  >
                    {/* Ambient glow on hover */}
                    <div
                      className={`pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-gradient-to-br ${style.glow} opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100`}
                    />

                    {/* Certificate image thumbnail */}
                    <div className="relative mb-4 aspect-[16/11] w-full overflow-hidden rounded-2xl bg-black/50 border border-line/10">
                      <img
                        src={cert.image}
                        alt={cert.title}
                        loading="lazy"
                        className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                      />
                      {/* Subtle hover overlay with preview badge */}
                      <div className="absolute inset-0 flex items-center justify-center bg-black/60 opacity-0 backdrop-blur-[2px] transition-opacity duration-300 group-hover:opacity-100">
                        <span className="flex items-center gap-1.5 rounded-full glass px-3.5 py-1.5 font-mono text-xs font-semibold text-white shadow-glow">
                          <svg
                            className="h-3.5 w-3.5 text-galaxy-cyan"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth="2"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 1010.5 18a7.5 7.5 0 006.15-3.35zM10.5 7.5v6m-3-3h6"
                            />
                          </svg>
                          Click to View
                        </span>
                      </div>
                    </div>

                    {/* Tags row: category / issuer badge & date */}
                    <div className="mb-3 flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium ${style.badge}`}
                      >
                        <span className={`h-1.5 w-1.5 rounded-full ${style.dot}`} />
                        {cert.issuer}
                      </span>
                      {cert.date && (
                        <span className="shrink-0 font-mono text-xs text-mist/50">
                          {cert.date}
                        </span>
                      )}
                    </div>

                    {/* Title */}
                    <h3 className="font-display text-base font-semibold text-ink transition-colors group-hover:text-galaxy-cyan">
                      {cert.title}
                    </h3>

                    {/* 1-2 sentence description */}
                    <p className="mt-2.5 flex-1 text-sm leading-relaxed text-mist/70">
                      {cert.description}
                    </p>

                    {/* Bottom preview hint */}
                    <div className="mt-4 flex items-center justify-between border-t border-line/10 pt-3 text-xs text-mist/50 group-hover:text-galaxy-cyan">
                      <span className="font-mono text-[11px] uppercase tracking-wider">
                        {cert.category}
                      </span>
                      <span className="flex items-center gap-1 font-mono text-[11px]">
                        Preview
                        <svg
                          className="h-3 w-3 transition-transform group-hover:translate-x-0.5"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth="2"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M9 5l7 7-7 7"
                          />
                        </svg>
                      </span>
                    </div>
                  </motion.article>
                )
              })}
            </AnimatePresence>
          </motion.div>
        )}
      </main>

      <Footer />

      {/* Lightbox Modal */}
      <CertificateModal
        activeCert={activeCert}
        activeCertIndex={activeCertIndex}
        totalCerts={filteredCerts.length}
        onClose={() => setActiveCertIndex(null)}
        onPrev={() =>
          setActiveCertIndex(
            (prev) => (prev - 1 + filteredCerts.length) % filteredCerts.length
          )
        }
        onNext={() =>
          setActiveCertIndex((prev) => (prev + 1) % filteredCerts.length)
        }
      />
    </div>
  )
}
