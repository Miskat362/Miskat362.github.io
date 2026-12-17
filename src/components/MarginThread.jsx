import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'

const SECTION_ORDER = [
  'home',
  'about',
  'skills',
  'projects',
  'research',
  'certificates',
  'experience',
  'education',
  'contact',
]

const EASE = [0.2, 0.6, 0.2, 1]

// A thin, ink-only stroke that keeps its weight at every viewport width.
function StrokePath({ d, opacity = 0.1, ...props }) {
  return (
    <path
      d={d}
      fill="none"
      stroke="currentColor"
      strokeWidth={1}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeOpacity={opacity}
      vectorEffect="non-scaling-stroke"
      {...props}
    />
  )
}

function Node({ x, y, r = 2.2, opacity = 0.24 }) {
  return (
    <circle
      cx={x}
      cy={y}
      r={r}
      fill="currentColor"
      fillOpacity={opacity}
    />
  )
}

function HeroMotif() {
  return (
    <g>
      <StrokePath d="M -16 -26 C -24 -26 -24 -15 -24 -9 C -24 -3 -30 0 -30 0 C -30 0 -24 3 -24 9 C -24 15 -24 26 -16 26" />
      <StrokePath d="M 16 -26 C 24 -26 24 -15 24 -9 C 24 -3 30 0 30 0 C 30 0 24 3 24 9 C 24 15 24 26 16 26" />
      <Node x={0} y={0} r={2.6} opacity={0.3} />
    </g>
  )
}

function SkillsMotif() {
  return (
    <g>
      {[-20, 0, 20].map((x) => (
        <StrokePath key={x} d={`M ${x} -30 L ${x} 4`} opacity={0.09} />
      ))}
      <StrokePath d="M -20 -14 L 20 -14" opacity={0.09} />
      <StrokePath d="M -20 4 C -20 18 -8 22 0 30" opacity={0.09} />
      <StrokePath d="M 0 4 L 0 30" opacity={0.09} />
      <StrokePath d="M 20 4 C 20 18 8 22 0 30" opacity={0.09} />
      <Node x={-20} y={-14} />
      <Node x={0} y={-14} />
      <Node x={20} y={-14} />
      <Node x={0} y={30} r={2.6} opacity={0.3} />
    </g>
  )
}

function ProjectsMotif() {
  const edges = [
    [-28, -20, 0, -14],
    [-28, 0, 0, -14],
    [-28, 0, 0, 14],
    [-28, 20, 0, 14],
    [0, -14, 28, 0],
    [0, 14, 28, 0],
  ]

  return (
    <g>
      {edges.map(([x1, y1, x2, y2]) => (
        <StrokePath
          key={`${x1}-${y1}-${x2}-${y2}`}
          d={`M ${x1} ${y1} L ${x2} ${y2}`}
          opacity={0.09}
        />
      ))}
      {[
        [-28, -20],
        [-28, 0],
        [-28, 20],
        [0, -14],
        [0, 14],
      ].map(([x, y]) => (
        <Node key={`${x}-${y}`} x={x} y={y} />
      ))}
      <Node x={28} y={0} r={2.6} opacity={0.3} />
    </g>
  )
}

function ResearchMotif() {
  return (
    <g>
      {/* The spine doubles as the y-axis; the plot hangs to its right. */}
      <StrokePath d="M 0 30 L 30 30" opacity={0.1} />
      <StrokePath
        d="M 0 -15 L 4 -15 M 0 0 L 4 0 M 0 15 L 4 15"
        opacity={0.09}
      />
      <StrokePath
        d="M 15 30 L 15 26 M 24 30 L 24 26"
        opacity={0.09}
      />
      <StrokePath
        d="M 3 -22 C 11 -22 17 -8 22 8 S 27 19 29 22"
        opacity={0.1}
      />
      <text
        x={5}
        y={-34}
        fill="currentColor"
        fillOpacity={0.32}
        fontFamily="'IBM Plex Mono', ui-monospace, monospace"
        fontSize={8}
        letterSpacing="0.08em"
      >
        loss
      </text>
      <Node x={29} y={22} r={2.6} opacity={0.3} />
    </g>
  )
}

function CertificatesMotif() {
  const frames = [
    [-22, -18],
    [4, -18],
    [-22, 0],
    [4, 0],
  ]

  return (
    <g>
      {frames.map(([x, y]) => (
        <rect
          key={`${x}-${y}`}
          x={x}
          y={y}
          width={18}
          height={14}
          fill="none"
          stroke="currentColor"
          strokeWidth={1}
          strokeOpacity={0.1}
          vectorEffect="non-scaling-stroke"
        />
      ))}
      <Node x={13} y={12} r={2} opacity={0.28} />
    </g>
  )
}

function ContactMotif() {
  return (
    <g>
      <StrokePath
        d="M -30 0 L 26 -18 L 8 24 L 0 4 Z"
        opacity={0.1}
      />
      <StrokePath d="M 0 4 L 26 -18" opacity={0.09} />
      <Node x={-30} y={0} r={2.4} opacity={0.3} />
    </g>
  )
}

const MOTIFS = [
  { id: 'home', Art: HeroMotif },
  { id: 'skills', Art: SkillsMotif },
  { id: 'projects', Art: ProjectsMotif },
  { id: 'research', Art: ResearchMotif },
  { id: 'certificates', Art: CertificatesMotif },
  { id: 'contact', Art: ContactMotif },
]

// Quiet pass-throughs: the thread simply carries a few ticks past these sections.
const TICKS = [
  { id: 'about', marks: [0] },
  { id: 'experience', marks: [-14, 0, 14] },
  { id: 'education', marks: [-8, 8] },
]

function Tick({ x, y }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <StrokePath d="M -6 0 L 6 0" opacity={0.09} />
      <Node x={6} y={0} r={1.6} opacity={0.22} />
    </g>
  )
}

function Motif({ x, y, reduce, children }) {
  const ref = useRef(null)
  const inView = useInView(ref, {
    once: true,
    amount: 0.15,
    margin: '0px 0px -12% 0px',
  })

  return (
    <motion.g
      ref={ref}
      transform={`translate(${x} ${y})`}
      initial={false}
      animate={{ opacity: reduce || inView ? 1 : 0 }}
      transition={{ duration: reduce ? 0 : 0.5, ease: EASE }}
    >
      {children}
    </motion.g>
  )
}

function buildSpine(points, center, amplitude) {
  let d = `M ${center.toFixed(2)} ${points[0].y}`

  for (let i = 1; i < points.length; i += 1) {
    const y0 = points[i - 1].y
    const y1 = points[i].y
    const dy = y1 - y0
    const direction = i % 2 === 1 ? 1 : -1
    const c1x = center + direction * amplitude
    const c2x = center - direction * amplitude

    d += ` C ${c1x.toFixed(2)} ${(y0 + dy * 0.35).toFixed(2)}, ${c2x.toFixed(2)} ${(y1 - dy * 0.35).toFixed(2)}, ${center.toFixed(2)} ${y1}`
  }

  return d
}

export default function MarginThread() {
  const reduce = useReducedMotion()
  const [enabled, setEnabled] = useState(false)
  const [wide, setWide] = useState(false)
  const [metrics, setMetrics] = useState({
    height: 0,
    gutter: 0,
    anchors: [],
    lead: 0,
  })
  const leadRef = useRef(0)
  leadRef.current = metrics.lead

  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  })
  // Keep the pen at the bottom of the viewport: the first screen is drawn at
  // rest, and each scroll step extends the thread just as it enters view.
  const dashOffset = useTransform(progress, (value) =>
    Math.max(0, 1 - leadRef.current - value)
  )

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1280px)')
    const mqWide = window.matchMedia('(min-width: 1440px)')

    const update = () => {
      setEnabled(mq.matches)
      setWide(mqWide.matches)
    }

    update()
    mq.addEventListener('change', update)
    mqWide.addEventListener('change', update)

    return () => {
      mq.removeEventListener('change', update)
      mqWide.removeEventListener('change', update)
    }
  }, [])

  useLayoutEffect(() => {
    if (!enabled) return

    const main = document.getElementById('main')
    if (!main) return

    const sections = [...main.querySelectorAll('section[id]')]
    if (!sections.length) return

    let cancelled = false
    let frame = 0

    const measure = () => {
      if (cancelled) return

      const mainRect = main.getBoundingClientRect()
      const firstRect = sections[0].getBoundingClientRect()
      const paddingRight =
        parseFloat(getComputedStyle(sections[0]).paddingRight) || 0
      const viewportWidth = document.documentElement.clientWidth
      const gutter = Math.max(
        0,
        Math.round(viewportWidth - (firstRect.right - paddingRight))
      )
      const height = Math.round(mainRect.height)

      const anchors = sections.map((section) => {
        const rect = section.getBoundingClientRect()
        return {
          id: section.id,
          top: Math.round(rect.top - mainRect.top),
          height: Math.round(rect.height),
        }
      })

      const pathStart = (anchors.find((a) => a.id === 'home')?.top ?? 0) + 150
      const contact = anchors.find((a) => a.id === 'contact')
      const pathEnd = contact ? contact.top + 90 : height
      const pathSpan = Math.max(1, pathEnd - pathStart)
      const lead = Math.min(
        0.5,
        Math.max(0, (window.innerHeight - pathStart) / pathSpan)
      )

      setMetrics((previous) => {
        if (
          previous.height === height &&
          previous.gutter === gutter &&
          previous.lead === lead &&
          JSON.stringify(previous.anchors) === JSON.stringify(anchors)
        ) {
          return previous
        }
        return { height, gutter, anchors, lead }
      })
    }

    const schedule = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(measure)
    }

    schedule()

    const observer =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(schedule) : null
    observer?.observe(main)
    sections.forEach((section) => observer?.observe(section))

    window.addEventListener('resize', schedule)
    document.fonts?.ready.then(schedule)

    return () => {
      cancelled = true
      cancelAnimationFrame(frame)
      observer?.disconnect()
      window.removeEventListener('resize', schedule)
    }
  }, [enabled])

  if (!enabled || metrics.height < 1 || metrics.gutter < 1) return null

  const anchorById = new Map(metrics.anchors.map((anchor) => [anchor.id, anchor]))
  const center = metrics.gutter / 2
  const amplitude = Math.min(36, Math.max(12, metrics.gutter * 0.18))

  const points = SECTION_ORDER.map((id) => {
    const anchor = anchorById.get(id)
    if (!anchor) return null

    const offset = id === 'home' ? 150 : 90
    return {
      id,
      y: Math.max(120, Math.min(anchor.top + offset, metrics.height - 80)),
    }
  }).filter(Boolean)

  if (points.length < 2) return null

  const pointById = new Map(points.map((point) => [point.id, point.y]))
  const path = buildSpine(points, center, amplitude)

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-y-0 right-0 z-0"
      style={{ width: metrics.gutter }}
    >
      <svg
        width={metrics.gutter}
        height={metrics.height}
        viewBox={`0 0 ${metrics.gutter} ${metrics.height}`}
        fill="none"
        focusable="false"
        role="presentation"
        style={{ color: 'var(--ink)' }}
      >
        <motion.path
          d={path}
          fill="none"
          stroke="currentColor"
          strokeWidth={1}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeOpacity={0.14}
          strokeDasharray="1 1"
          pathLength={1}
          vectorEffect="non-scaling-stroke"
          style={{ strokeDashoffset: reduce ? 0 : dashOffset }}
        />

        {!wide &&
          points.map(({ id, y }) => (
            <Node key={id} x={center} y={y} r={1.8} opacity={0.22} />
          ))}

        {wide &&
          TICKS.map(({ id, marks }) => {
            const y = pointById.get(id)
            if (y == null) return null

            return marks.map((dy) => (
              <Tick key={`${id}-${dy}`} x={center} y={y + dy} />
            ))
          })}

        {wide &&
          MOTIFS.map(({ id, Art }) => {
            const y = pointById.get(id)
            if (y == null) return null

            return (
              <Motif key={id} x={center} y={y} reduce={reduce}>
                <Art />
              </Motif>
            )
          })}
      </svg>
    </div>
  )
}
