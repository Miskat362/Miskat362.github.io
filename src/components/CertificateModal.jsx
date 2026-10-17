import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { motion, AnimatePresence } from 'framer-motion'

export default function CertificateModal({
  activeCert,
  activeCertIndex,
  totalCerts,
  onClose,
  onPrev,
  onNext,
}) {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!activeCert) return

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose()
      } else if (e.key === 'ArrowRight') {
        onNext()
      } else if (e.key === 'ArrowLeft') {
        onPrev()
      }
    }

    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = originalOverflow
    }
  }, [activeCert, onClose, onPrev, onNext])

  if (!mounted) return null

  // Portal directly to document.body so modal is above the fixed navbar and outside main stacking context
  return createPortal(
    <AnimatePresence>
      {activeCert && (
        <motion.div
          key="certificate-modal-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/85 p-4 pt-20 pb-6 sm:p-6 sm:pt-24 backdrop-blur-md"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 280 }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[88vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl glass glow-border bg-[#0a0418]/95 p-5 shadow-2xl sm:p-6"
          >
            {/* Modal header with category, counter & navigation */}
            <div className="mb-4 flex items-center justify-between gap-4 border-b border-line/10 pb-3">
              <div className="flex items-center gap-3">
                <span className="rounded-full border border-galaxy-cyan/40 bg-galaxy-cyan/10 px-3 py-1 font-mono text-xs text-galaxy-cyan">
                  {activeCert.category}
                </span>
                <span className="font-mono text-xs text-mist/60">
                  {activeCertIndex + 1} of {totalCerts}
                </span>
              </div>

              <div className="flex items-center gap-2">
                {/* Previous button */}
                <button
                  type="button"
                  onClick={onPrev}
                  title="Previous"
                  className="grid h-9 w-9 place-items-center rounded-full glass hover:bg-ink/10 text-mist/80 hover:text-white transition"
                >
                  <svg
                    className="h-4 w-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M15 19l-7-7 7-7"
                    />
                  </svg>
                </button>

                {/* Next button */}
                <button
                  type="button"
                  onClick={onNext}
                  title="Next"
                  className="grid h-9 w-9 place-items-center rounded-full glass hover:bg-ink/10 text-mist/80 hover:text-white transition"
                >
                  <svg
                    className="h-4 w-4"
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
                </button>

                {/* Close button */}
                <button
                  type="button"
                  onClick={onClose}
                  title="Close"
                  className="grid h-9 w-9 place-items-center rounded-full glass hover:bg-rose-500/20 text-mist/80 hover:text-rose-400 transition"
                >
                  <svg
                    className="h-4 w-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>
            </div>

            {/* Modal image preview */}
            <div className="relative flex flex-1 items-center justify-center overflow-hidden rounded-2xl bg-black/60 p-2 border border-line/10">
              <img
                src={activeCert.image}
                alt={activeCert.title}
                className="max-h-[54vh] w-auto max-w-full rounded-lg object-contain shadow-2xl"
              />
            </div>

            {/* Modal details footer */}
            <div className="mt-4 flex flex-col gap-2">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h4 className="font-display text-lg font-bold text-ink">
                  {activeCert.title}
                </h4>
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs text-galaxy-cyan">
                    {activeCert.issuer}
                  </span>
                  {activeCert.date && (
                    <span className="font-mono text-xs text-mist/50">
                      {activeCert.date}
                    </span>
                  )}
                </div>
              </div>

              <p className="text-sm leading-relaxed text-mist/80">
                {activeCert.description}
              </p>

              <div className="mt-2 flex items-center justify-end border-t border-line/10 pt-2.5">
                <a
                  href={activeCert.image}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full glass px-3.5 py-1.5 font-mono text-xs text-galaxy-cyan hover:bg-galaxy-cyan/10 transition"
                >
                  Open original image
                  <svg
                    className="h-3.5 w-3.5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                    />
                  </svg>
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  )
}
