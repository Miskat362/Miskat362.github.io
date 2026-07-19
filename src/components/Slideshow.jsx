import { useState, useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

// Auto-advancing image slideshow. A single image renders as a static frame;
// multiple images cross-fade and expose dots for manual control.
export default function Slideshow({ images = [], alt = '', interval = 3200 }) {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const many = images.length > 1

  useEffect(() => {
    if (!many || paused) return
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % images.length)
    }, interval)
    return () => clearInterval(id)
  }, [many, paused, images.length, interval])

  if (images.length === 0) return null

  return (
    <div
      className="relative aspect-video w-full overflow-hidden rounded-2xl border border-line/10 bg-ink/5"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <AnimatePresence mode="sync">
        <motion.img
          key={index}
          src={images[index]}
          alt={`${alt}${many ? ` — ${index + 1}` : ''}`}
          loading="lazy"
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: 'easeInOut' }}
          className="absolute inset-0 h-full w-full object-cover"
        />
      </AnimatePresence>

      {/* subtle gradient so text/badges on top stay readable */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

      {many && (
        <div className="absolute bottom-2 left-1/2 flex -translate-x-1/2 gap-1.5">
          {images.map((_, i) => (
            <button
              key={i}
              onClick={(e) => {
                e.preventDefault()
                setIndex(i)
              }}
              aria-label={`Show image ${i + 1}`}
              className={`h-1.5 rounded-full transition-all ${
                i === index ? 'w-5 bg-white' : 'w-1.5 bg-white/50 hover:bg-white/80'
              }`}
            />
          ))}
        </div>
      )}
    </div>
  )
}
