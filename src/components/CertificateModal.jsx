import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'

export default function CertificateModal({
  activeCert,
  activeCertIndex,
  totalCerts,
  onClose,
  onPrev,
  onNext,
  returnFocusRef,
}) {
  const [mounted, setMounted] = useState(false)
  const reduce = useReducedMotion()
  const dialogRef = useRef(null)
  const handlers = useRef({ onClose, onPrev, onNext })
  handlers.current = { onClose, onPrev, onNext }

  useEffect(() => {
    setMounted(true)
  }, [])

  const open = Boolean(activeCert)

  // Keyboard access: arrows / Escape, focus moves into the dialog on open,
  // Tab stays inside it, and focus returns to the card that opened it.
  useEffect(() => {
    if (!open) return

    const previous = document.activeElement
    dialogRef.current?.focus()

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        handlers.current.onClose()
        return
      }
      if (e.key === 'ArrowRight') {
        handlers.current.onNext()
        return
      }
      if (e.key === 'ArrowLeft') {
        handlers.current.onPrev()
        return
      }
      if (e.key !== 'Tab') return

      const root = dialogRef.current
      if (!root) return
      const focusable = Array.from(
        root.querySelectorAll(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      ).filter((el) => el.getClientRects().length > 0)
      if (focusable.length === 0) {
        e.preventDefault()
        return
      }

      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      const active = document.activeElement

      if (e.shiftKey) {
        if (active === first || active === root || !root.contains(active)) {
          e.preventDefault()
          last.focus()
        }
      } else if (active === last || !root.contains(active)) {
        e.preventDefault()
        first.focus()
      }
    }

    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    // Keep the dimmed page out of the accessibility tree while the dialog is
    // open. The dialog is portalled to <body>, outside #root.
    const appRoot = document.getElementById('root')
    if (appRoot) appRoot.inert = true

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = originalOverflow
      if (appRoot) appRoot.inert = false
      const target = returnFocusRef?.current || previous
      if (target instanceof HTMLElement && target.isConnected) target.focus()
    }
  }, [open, returnFocusRef])

  if (!mounted) return null

  // Portal directly to document.body so modal is above the fixed navbar and outside main stacking context
  return createPortal(
    <AnimatePresence>
      {activeCert && (
        <motion.div
          key="certificate-modal-overlay"
          initial={reduce ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: reduce ? 0 : 0.18 } }}
          onClick={onClose}
          className="fixed inset-0 z-[1000] flex items-center justify-center bg-ink/75 p-4 pb-6 pt-20 sm:p-6 sm:pt-24"
        >
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="certificate-modal-title"
            aria-describedby="certificate-modal-description"
            tabIndex={-1}
            initial={reduce ? false : { scale: 0.98, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={
              reduce
                ? { opacity: 0, transition: { duration: 0 } }
                : { scale: 0.98, opacity: 0 }
            }
            transition={{ duration: reduce ? 0 : 0.18, ease: [0.2, 0.6, 0.2, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[88vh] w-full max-w-4xl flex-col overflow-hidden border border-rule bg-paper p-5 focus:outline-none sm:p-6"
          >
            {/* Modal header with category, counter & navigation */}
            <div className="mb-4 flex items-center justify-between gap-3 border-b border-rule pb-3">
              <div className="flex min-w-0 items-center gap-2 sm:gap-3">
                <span className="max-w-[9.5rem] border border-rule px-2.5 py-1 text-xs leading-snug text-ink-muted sm:max-w-none">
                  {activeCert.category}
                </span>
                <span className="meta shrink-0 whitespace-nowrap">
                  {activeCertIndex + 1} of {totalCerts}
                </span>
              </div>

              <div className="flex items-center gap-2">
                {/* Previous button */}
                <button
                  type="button"
                  onClick={onPrev}
                  title="Previous"
                  aria-label="Previous certificate"
                  className="grid h-11 w-11 place-items-center border border-rule text-ink-muted transition-colors hover:border-ink hover:text-ink sm:h-8 sm:w-8"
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
                  aria-label="Next certificate"
                  className="grid h-11 w-11 place-items-center border border-rule text-ink-muted transition-colors hover:border-ink hover:text-ink sm:h-8 sm:w-8"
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
                  aria-label="Close certificate preview"
                  className="grid h-11 w-11 place-items-center border border-rule text-ink-muted transition-colors hover:border-ink hover:text-ink sm:h-8 sm:w-8"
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
            <div className="relative flex flex-1 items-center justify-center overflow-hidden border border-rule bg-paper-sunken p-2">
              <img
                src={activeCert.image}
                alt={`Certificate: ${activeCert.title}`}
                className="max-h-[54vh] w-auto max-w-full object-contain"
              />
            </div>

            {/* Modal details footer */}
            <div className="mt-4 flex flex-col gap-2">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2
                  id="certificate-modal-title"
                  className="font-display text-lg font-medium leading-snug text-ink"
                >
                  {activeCert.title}
                </h2>
                <div className="flex items-center gap-3">
                  <span className="text-xs text-ink-muted">{activeCert.issuer}</span>
                  {activeCert.date && (
                    <span className="meta">{activeCert.date}</span>
                  )}
                </div>
              </div>

              <p
                id="certificate-modal-description"
                className="text-sm leading-relaxed text-ink-secondary"
              >
                {activeCert.description}
              </p>

              <div className="mt-2 flex items-center justify-end border-t border-rule pt-2.5">
                <a
                  href={activeCert.image}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1.5 border border-rule px-3.5 py-2 text-xs font-medium text-ink transition-colors hover:border-ink sm:min-h-0 sm:py-1.5"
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
