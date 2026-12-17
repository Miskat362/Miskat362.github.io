import { useState } from 'react'

// Manual image frames: no autoplay, no zoom. Arrows are dots only when there
// is more than one image. Sits above the row-wide link hit area.
export default function Slideshow({ images = [], alt = '', className = '' }) {
  const [index, setIndex] = useState(0)

  if (images.length === 0) return null
  const many = images.length > 1

  return (
    <div
      className={`relative aspect-[16/10] w-full overflow-hidden border border-rule bg-paper-sunken transition-colors duration-150 group-hover:border-ink/30 ${className}`}
    >
      <img
        src={images[index]}
        alt={`${alt}${many ? ` — ${index + 1}` : ''}`}
        loading="lazy"
        className="h-full w-full object-cover"
      />

      {many && (
        <div className="absolute bottom-0 left-1 z-10 flex">
          {images.map((_, i) => {
            const current = i === index
            return (
              <button
                key={i}
                type="button"
                onClick={(e) => {
                  e.preventDefault()
                  e.stopPropagation()
                  setIndex(i)
                }}
                aria-label={`Show image ${i + 1} of ${images.length}`}
                aria-current={current}
                className="group/dot relative h-11 w-11"
              >
                <span
                  className={`absolute inset-x-3 bottom-2 h-1 transition-colors duration-150 ${
                    current
                      ? 'bg-paper'
                      : 'bg-paper/70 group-hover/dot:bg-paper'
                  }`}
                />
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}
