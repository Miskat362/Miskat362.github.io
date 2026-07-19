import { useMemo } from 'react'

// A lightweight CSS-only layer of streaking "falling" stars.
// Sits above the 3D galaxy but below the content.
export default function ShootingStars({ count = 8 }) {
  const stars = useMemo(
    () =>
      Array.from({ length: count }, () => ({
        top: `${Math.random() * 60 - 10}%`,
        left: `${Math.random() * 100}%`,
        delay: `${Math.random() * 8}s`,
        duration: `${2.5 + Math.random() * 4}s`,
        tail: `${60 + Math.random() * 120}px`,
        angle: `${18 + Math.random() * 24}deg`,
        travel: `${90 + Math.random() * 60}vmax`,
      })),
    [count]
  )

  return (
    <div className="shooting-stars pointer-events-none fixed inset-0 z-40" aria-hidden="true">
      {stars.map((s, i) => (
        <span
          key={i}
          className="shooting-star"
          style={{
            '--start-top': s.top,
            '--start-left': s.left,
            '--delay': s.delay,
            '--duration': s.duration,
            '--tail': s.tail,
            '--angle': s.angle,
            '--travel': s.travel,
          }}
        />
      ))}
    </div>
  )
}
