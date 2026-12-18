import { useState, useMemo, useRef, useLayoutEffect } from 'react'
import CertificateCard from './CertificateCard'
import CertificateModal from './CertificateModal'
import Footer from './Footer'
import { certificates } from '../data/content'
import { ArrowLeft } from './Icons'

export default function CertificatesPage({ onBack }) {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [activeCertIndex, setActiveCertIndex] = useState(null)
  const triggerRef = useRef(null)
  const headingRef = useRef(null)

  const categories = useMemo(() => {
    const unique = Array.from(
      new Set(certificates.map((c) => c.category).filter(Boolean))
    )
    return ['All', ...unique]
  }, [])

  // Route change: land at the top before paint and hand focus to the page
  // heading so keyboard and screen-reader users start at the archive.
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
    headingRef.current?.focus({ preventScroll: true })
  }, [])

  // Filter while keeping the curated order from the data file.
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
  const filtering = selectedCategory !== 'All' || searchQuery.trim() !== ''

  const resetFilters = () => {
    setSelectedCategory('All')
    setSearchQuery('')
    setActiveCertIndex(null)
  }

  return (
    <div className="min-h-screen">
      <main
        id="main"
        tabIndex={-1}
        className="mx-auto w-full max-w-[1120px] px-5 pb-20 pt-28 focus:outline-none sm:px-8 md:pt-32"
      >
        <a
          href="#certificates"
          onClick={(e) => {
            e.preventDefault()
            onBack()
          }}
          className="group inline-flex min-h-[44px] items-center gap-2 text-sm text-ink-muted transition-colors duration-150 hover:text-ink"
        >
          <ArrowLeft
            width={15}
            height={15}
            className="transition-transform duration-150 group-hover:-translate-x-0.5"
          />
          Back to portfolio
        </a>

        <header className="mt-8 border-t border-rule pt-6 md:mt-12 md:pt-8">
          <h1
            ref={headingRef}
            tabIndex={-1}
            className="section-heading text-[clamp(1.875rem,3.2vw,2.75rem)] text-ink focus:outline-none"
          >
            All certificates
          </h1>
          <p className="measure mt-4 text-[0.9375rem] leading-relaxed text-ink-secondary">
            Complete record of conference presentations, hackathons, and
            specialized training — including ECCT 2026, Sheba Platform &amp;
            SheSTEM, NetCom Learning, AI CERTs, Cyber Security Club DIU,
            Anthropic, Kaggle, and Microsoft.
          </p>
        </header>

        <div className="mt-10 border-t border-rule pt-5">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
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
                  aria-pressed={isActive}
                  className={`inline-flex min-h-[44px] items-center text-sm transition-colors duration-150 ${
                    isActive ? 'text-ink' : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  <span
                    className={
                      isActive
                        ? 'underline decoration-accent decoration-1 underline-offset-4'
                        : undefined
                    }
                  >
                    {cat}
                  </span>
                  <span className="ml-1.5 font-mono text-[11px] tabular-nums text-ink-muted">
                    {count}
                  </span>
                </button>
              )
            })}
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
            <input
              type="search"
              placeholder="Search certificates"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value)
                setActiveCertIndex(null)
              }}
              aria-label="Search certificates by title, issuer, category, or description"
              className="min-h-[44px] w-full max-w-sm border-b border-rule bg-transparent py-3 text-sm text-ink placeholder:text-ink-muted focus:border-ink"
            />

            <div className="flex min-h-[1.25rem] items-center gap-4">
              <p className="meta" role="status" aria-live="polite">
                {filtering
                  ? `Showing ${filteredCerts.length} of ${certificates.length}`
                  : ''}
              </p>
              {filtering && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="meta inline-flex min-h-[44px] items-center underline decoration-rule underline-offset-4 transition-colors duration-150 hover:text-ink hover:decoration-accent"
                >
                  Clear filters
                </button>
              )}
            </div>
          </div>
        </div>

        {filteredCerts.length === 0 ? (
          <div className="mt-14 border-t border-rule pt-10">
            <p className="text-ink-secondary">
              No certificates match those filters.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-2 inline-flex min-h-[44px] items-center text-sm text-ink underline decoration-rule underline-offset-4 transition-colors hover:decoration-accent"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="mt-12 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {filteredCerts.map((cert, index) => (
              <CertificateCard
                key={cert.title + cert.image}
                cert={cert}
                headingLevel={2}
                onOpen={(event) => {
                  triggerRef.current = event.currentTarget
                  setActiveCertIndex(index)
                }}
              />
            ))}
          </div>
        )}
      </main>

      <Footer />

      <CertificateModal
        activeCert={activeCert}
        activeCertIndex={activeCertIndex}
        totalCerts={filteredCerts.length}
        returnFocusRef={triggerRef}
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
