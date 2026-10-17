import { useState } from 'react'
import { motion } from 'framer-motion'
import Section from './Section'
import { certificates } from '../data/content'
import CertificateModal from './CertificateModal'

// Category styling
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

export default function Certificates({ onViewAll }) {
  const [activeCertIndex, setActiveCertIndex] = useState(null)

  // Top 5 featured certificates
  const featuredCerts = certificates.slice(0, 5)
  const totalCount = certificates.length
  const remainingCount = Math.max(0, certificates.length - featuredCerts.length)

  const activeCert =
    activeCertIndex !== null ? featuredCerts[activeCertIndex] : null

  return (
    <Section
      id="certificates"
      eyebrow="Credentials & Accreditations"
      title="Certificates"
    >
      {/* 5 featured certificate cards */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {featuredCerts.map((cert, index) => {
          const style = categoryStyles[cert.category] || defaultStyle

          return (
            <motion.article
              key={cert.title + cert.image}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: (index % 3) * 0.1 }}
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
      </div>

      {/* Single, prominent "View All" Button */}
      <div className="mt-12 text-center">
        <button
          type="button"
          onClick={onViewAll}
          className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-galaxy-cyan via-galaxy-pink to-galaxy-violet p-[1.5px] font-semibold text-white shadow-glow transition hover:scale-105 active:scale-95"
        >
          <span className="flex items-center gap-2.5 rounded-full bg-[#070214] px-8 py-3.5 text-sm font-semibold text-ink transition group-hover:bg-opacity-80">
            <span>View All {totalCount} Certificates</span>
            {remainingCount > 0 && (
              <span className="rounded-full bg-galaxy-cyan/20 px-2 py-0.5 font-mono text-xs text-galaxy-cyan">
                +{remainingCount} more
              </span>
            )}
            <svg
              className="h-4 w-4 text-galaxy-cyan transition-transform group-hover:translate-x-1"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M14 5l7 7m0 0l-7 7m7-7H3"
              />
            </svg>
          </span>
        </button>
      </div>

      {/* Lightbox Modal for the featured 5 cards */}
      <CertificateModal
        activeCert={activeCert}
        activeCertIndex={activeCertIndex}
        totalCerts={featuredCerts.length}
        onClose={() => setActiveCertIndex(null)}
        onPrev={() =>
          setActiveCertIndex(
            (prev) => (prev - 1 + featuredCerts.length) % featuredCerts.length
          )
        }
        onNext={() =>
          setActiveCertIndex((prev) => (prev + 1) % featuredCerts.length)
        }
      />
    </Section>
  )
}
