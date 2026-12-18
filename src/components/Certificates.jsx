import { useRef, useState } from 'react'
import Section from './Section'
import CertificateCard from './CertificateCard'
import CertificateModal from './CertificateModal'
import { certificates } from '../data/content'
import { ArrowUpRight } from './Icons'

export default function Certificates({ onViewAll }) {
  const [activeCertIndex, setActiveCertIndex] = useState(null)
  const triggerRef = useRef(null)

  // Six featured certificates fill two rows of the three-column grid; the
  // rest live on the archive page.
  const featuredCerts = certificates.slice(0, 6)
  const totalCount = certificates.length

  const activeCert =
    activeCertIndex !== null ? featuredCerts[activeCertIndex] : null

  return (
    <Section id="certificates" title="Certificates">
      <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {featuredCerts.map((cert, index) => (
          <CertificateCard
            key={cert.title + cert.image}
            cert={cert}
            onOpen={(event) => {
              triggerRef.current = event.currentTarget
              setActiveCertIndex(index)
            }}
          />
        ))}
      </div>

      <div className="mt-12">
        <a
          href="#/certificates"
          onClick={(e) => {
            e.preventDefault()
            onViewAll()
          }}
          className="group inline-flex min-h-[44px] items-center gap-2.5 border border-rule px-5 py-2.5 text-sm font-medium text-ink transition-colors duration-150 hover:border-ink"
        >
          View all {totalCount} certificates
          <ArrowUpRight
            width={15}
            height={15}
            className="transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </a>
      </div>

      <CertificateModal
        activeCert={activeCert}
        activeCertIndex={activeCertIndex}
        totalCerts={featuredCerts.length}
        returnFocusRef={triggerRef}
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
