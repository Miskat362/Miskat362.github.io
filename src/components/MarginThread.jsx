import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'

const INK = '#1A1A17'
const ACCENT = '#A63A24'
const PAPER = '#F7F4EE'
const MONO = "'IBM Plex Mono', ui-monospace, monospace"

const clamp = (value, min, max) => Math.min(max, Math.max(min, value))

// A stroke that can draw itself via a MotionValue (dash = null renders static).
function InkPath({ d, dash = null, opacity = 0.38, width = 1.7, ...rest }) {
  if (!dash) {
    return (
      <path
        d={d}
        fill="none"
        stroke={INK}
        strokeOpacity={opacity}
        strokeWidth={width}
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
        {...rest}
      />
    )
  }

  return (
    <motion.path
      d={d}
      fill="none"
      stroke={INK}
      strokeOpacity={opacity}
      strokeWidth={width}
      strokeLinecap="round"
      strokeLinejoin="round"
      vectorEffect="non-scaling-stroke"
      pathLength={1}
      strokeDasharray="1 1"
      style={{ strokeDashoffset: dash }}
      {...rest}
    />
  )
}

function AccentNode({ x, y, r = 3 }) {
  return <circle cx={x} cy={y} r={r} fill={ACCENT} />
}

function InkNode({ x, y, r = 2.8 }) {
  return (
    <circle
      cx={x}
      cy={y}
      r={r}
      fill={PAPER}
      stroke={INK}
      strokeOpacity={0.38}
      strokeWidth={1.7}
    />
  )
}

function Label({ x, y, children, anchor = 'start' }) {
  return (
    <text
      x={x}
      y={y}
      fill={INK}
      fillOpacity={0.55}
      fontFamily={MONO}
      fontSize={8.5}
      letterSpacing="0.04em"
      textAnchor={anchor}
    >
      {children}
    </text>
  )
}

function MotifGroup({
  x,
  y,
  scale = 1,
  progress,
  range,
  reduce,
  children,
}) {
  const t = useTransform(progress, range, [0, 1], { clamp: true })
  const opacity = useTransform(t, [0, 0.18, 1], [0, 0.55, 1])
  const dash = useTransform(t, [0, 1], [1, 0])

  return (
    <motion.g
      transform={`translate(${x.toFixed(2)} ${y.toFixed(2)}) scale(${scale})`}
      style={{ opacity: reduce ? 1 : opacity }}
    >
      {typeof children === 'function' ? children(reduce ? null : dash) : children}
    </motion.g>
  )
}

/* ── Main motifs ─────────────────────────────────────────────── */

function HeroBracesMotif({ dash }) {
  return (
    <g>
      <InkPath
        d="M -10 -28 C -20 -28 -20 -16 -20 -10 C -20 -3 -27 0 -27 0 C -27 0 -20 3 -20 10 C -20 16 -20 28 -10 28"
        dash={dash}
      />
      <InkPath
        d="M 10 -28 C 20 -28 20 -16 20 -10 C 20 -3 27 0 27 0 C 27 0 20 3 20 10 C 20 16 20 28 10 28"
        dash={dash}
      />
      <InkPath d="M -10 38 L 10 38" dash={dash} />
      <AccentNode x={0} y={0} r={3.2} />
    </g>
  )
}

function SkillsDatabaseMotif({ dash }) {
  return (
    <g>
      {/* Database cylinder */}
      <InkPath
        d="M -22 -24 A 22 7 0 1 0 22 -24 A 22 7 0 1 0 -22 -24"
        dash={dash}
      />
      <InkPath d="M -22 -24 L -22 14 M 22 -24 L 22 14" dash={dash} />
      <InkPath d="M -22 -10 Q 0 4 22 -10" dash={dash} />
      <InkPath d="M -22 2 Q 0 16 22 2" dash={dash} />
      <InkPath d="M -22 14 Q 0 28 22 14" dash={dash} />
      {/* API sync wiring */}
      <InkPath d="M 22 -14 L 38 -22 L 46 -22" dash={dash} />
      <InkPath d="M 22 4 L 38 12 L 46 12" dash={dash} />
      <InkPath d="M 35 18 L 43 18 M 40 15 L 43 18 L 40 21" dash={dash} />
      <AccentNode x={46} y={-22} r={2.8} />
      <InkNode x={46} y={12} r={2.6} />
      <AccentNode x={0} y={-24} r={2.2} />
    </g>
  )
}

function ProjectsNeuralHubMotif({ dash }) {
  const layers = [
    { x: -44, ys: [-24, 0, 24] },
    { x: -16, ys: [-30, -10, 10, 30] },
    { x: 14, ys: [-24, -8, 8, 24] },
    { x: 42, ys: [-12, 12] },
  ]

  let edges = ''
  for (let l = 0; l < layers.length - 1; l += 1) {
    const a = layers[l]
    const b = layers[l + 1]
    a.ys.forEach((y1) => {
      b.ys.forEach((y2) => {
        edges += `M ${a.x} ${y1} L ${b.x} ${y2} `
      })
    })
  }

  const nodes = layers.flatMap((layer) =>
    layer.ys.map((y) => ({ x: layer.x, y }))
  )
  const accent = new Set(['-16:10', '14:-8', '42:12'])

  return (
    <g>
      {/* Cross-attention arcs */}
      <InkPath
        d="M -16 -30 Q 14 -44 42 -12 M -16 30 Q 14 44 42 12"
        strokeDasharray="2 4"
      />
      <InkPath d={edges} dash={dash} />
      {nodes.map((node) => {
        const key = `${node.x}:${node.y}`
        return accent.has(key) ? (
          <AccentNode key={key} x={node.x} y={node.y} r={3} />
        ) : (
          <InkNode key={key} x={node.x} y={node.y} r={2.7} />
        )
      })}
      <InkPath d="M -44 -36 L 42 -36" dash={dash} />
    </g>
  )
}

function ResearchLossMotif({ dash, compact }) {
  return (
    <g>
      <InkPath d="M -44 -32 L -44 28 L 44 28" dash={dash} />
      <InkPath
        d="M -44 -16 L -38 -16 M -44 0 L -38 0 M -44 16 L -38 16 M -28 28 L -28 22 M -12 28 L -12 22 M 4 28 L 4 22 M 20 28 L 20 22"
        dash={dash}
      />
      <InkPath
        d="M -44 25 L 44 25"
        strokeDasharray="2 4"
      />
      <InkPath
        d="M -40 -24 C -22 -24 -10 -12 -2 2 C 8 16 24 24 40 25"
        dash={dash}
      />
      {!compact && (
        <Label x={-44} y={-40}>
          convergence
        </Label>
      )}
      <AccentNode x={40} y={25} r={3.2} />
    </g>
  )
}

function CertificatesGridMotif({ dash }) {
  const frames = [
    [-30, -26],
    [2, -26],
    [-30, 0],
    [2, 0],
  ]

  return (
    <g>
      {frames.map(([x, y]) => (
        <InkPath
          key={`${x}:${y}`}
          d={`M ${x} ${y} h 26 v 20 h -26 Z`}
          dash={dash}
        />
      ))}
      <InkPath
        d="M -24 -20 L -10 -20 M -24 -14 L -18 -14 M 8 -20 L 22 -20 M 8 -14 L 16 -14 M -24 6 L -10 6 M -24 12 L -16 12 M 8 6 L 22 6 M 8 12 L 14 12"
        dash={dash}
      />
      <AccentNode x={15} y={10} r={2.6} />
    </g>
  )
}

function ExperienceGitGraphMotif({ dash }) {
  return (
    <g>
      {/* Main trunk */}
      <InkPath d="M -26 -36 L -26 36" dash={dash} />
      {/* Feature branch A: forks at the top commit, merges back mid-trunk */}
      <InkPath
        d="M -26 -28 C -10 -28 -2 -28 12 -28 L 12 -10 C 12 -8 10 -8 6 -8 L -26 -8"
        dash={dash}
      />
      {/* Feature branch B: forks mid-trunk, merges near the bottom */}
      <InkPath
        d="M -26 10 C -12 10 -2 10 24 10 L 24 26 C 24 30 20 30 14 30 L -26 30"
        dash={dash}
      />
      {/* Commits on main */}
      <InkNode x={-26} y={-28} r={3} />
      <InkNode x={-26} y={10} r={3} />
      <InkNode x={-26} y={-36} r={2.6} />
      {/* Feature branch commits */}
      <InkNode x={12} y={-28} r={2.8} />
      <InkNode x={12} y={-10} r={2.8} />
      <InkNode x={24} y={10} r={2.8} />
      <InkNode x={24} y={26} r={2.8} />
      {/* Merge dots */}
      <AccentNode x={-26} y={-8} r={3.2} />
      <AccentNode x={-26} y={30} r={3.2} />
    </g>
  )
}

function EducationBookMotif({ dash }) {
  return (
    <g>
      {/* Open book */}
      <InkPath
        d="M 0 -2 C -10 -9 -24 -9 -36 -3 L -36 24 C -24 18 -10 18 0 25 Z"
        dash={dash}
      />
      <InkPath
        d="M 0 -2 C 10 -9 24 -9 36 -3 L 36 24 C 24 18 10 18 0 25 Z"
        dash={dash}
      />
      <InkPath d="M 0 -2 L 0 25" dash={dash} />
      {/* Ruled page lines */}
      <InkPath
        d="M -29 5 C -21 2 -12 2 -6 5 M -29 13 C -21 10 -12 10 -6 13"
        dash={dash}
      />
      {/* Graduation cap */}
      <InkPath d="M -19 -25 L 0 -34 L 19 -25 L 0 -16 Z" dash={dash} />
      <InkPath
        d="M -10 -21 L -10 -13 C -6 -9 6 -9 10 -13 L 10 -21"
        dash={dash}
      />
      <InkPath d="M 19 -25 L 19 -13" dash={dash} />
      <AccentNode x={19} y={-13} r={2.8} />
      {/* Knowledge tree growing from the right page */}
      <InkPath
        d="M 18 20 L 18 6 M 18 14 L 10 8 M 18 14 L 26 8"
        dash={dash}
      />
      <AccentNode x={18} y={4} r={2.4} />
      <InkNode x={10} y={8} r={2.3} />
      <InkNode x={26} y={8} r={2.3} />
    </g>
  )
}

function ContactPlaneMotif({ dash }) {
  return (
    <g>
      <InkPath d="M -42 0 L 14 -14 L 4 14 L -6 4 Z" dash={dash} />
      <InkPath d="M -6 4 L 14 -14" dash={dash} />
      <InkPath d="M -42 0 L 4 14" dash={dash} />
      <AccentNode x={14} y={-14} r={2.8} />
    </g>
  )
}

/* ── Mobile micro motifs ─────────────────────────────────────── */

function MicroBraces({ dash }) {
  return (
    <g>
      <InkPath
        d="M -2 -6 Q -5 -6 -5 -2 L -5 -1 Q -5 0 -7 0 Q -5 0 -5 1 L -5 2 Q -5 6 -2 6"
        dash={dash}
      />
      <InkPath
        d="M 2 -6 Q 5 -6 5 -2 L 5 -1 Q 5 0 7 0 Q 5 0 5 1 L 5 2 Q 5 6 2 6"
        dash={dash}
      />
      <AccentNode x={0} y={0} r={1.5} />
    </g>
  )
}

function MicroLoss({ dash }) {
  return (
    <g>
      <InkPath
        d="M -6 -6 L -6 6 L 7 6"
        dash={dash}
      />
      <InkPath
        d="M -5 -4 C -1 -4 1 0 3 3 S 5 5 6 5"
        dash={dash}
      />
      <AccentNode x={6} y={5} r={1.5} />
    </g>
  )
}

function MicroPlane({ dash }) {
  return (
    <g>
      <InkPath
        d="M -6 0 L 5 -4 L 2 5 L 0 1 Z"
        dash={dash}
      />
      <InkPath
        d="M 0 1 L 5 -4"
        dash={dash}
      />
      <AccentNode x={5} y={-4} r={1.4} />
    </g>
  )
}

/* ── Desktop floating sketches ───────────────────────────────── */

function TerminalSketch() {
  return (
    <g stroke={INK} strokeOpacity={0.18} strokeWidth={1.4} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d="M -48 -30 H 48 V 30 H -48 Z" />
      <path d="M -48 -18 H 48" />
      <circle cx="-40" cy="-24" r="1.5" fill={INK} fillOpacity={0.18} stroke="none" />
      <circle cx="-34" cy="-24" r="1.5" fill={INK} fillOpacity={0.18} stroke="none" />
      <circle cx="-28" cy="-24" r="1.5" fill={INK} fillOpacity={0.18} stroke="none" />
      <text
        x="-40"
        y="10"
        fill={INK}
        fillOpacity={0.28}
        stroke="none"
        fontFamily={MONO}
        fontSize={10}
        letterSpacing="0.02em"
      >
        &gt;_ train.py
      </text>
    </g>
  )
}

function BinaryTreeSketch() {
  const nodes = [
    [0, -14],
    [-18, 6],
    [18, 6],
    [-30, 24],
    [-8, 24],
    [8, 24],
    [30, 24],
  ]

  return (
    <g stroke={INK} strokeOpacity={0.18} strokeWidth={1.4} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <text
        x="-38"
        y="-28"
        fill={INK}
        fillOpacity={0.28}
        stroke="none"
        fontFamily={MONO}
        fontSize={8.5}
        letterSpacing="0.04em"
      >
        // binary tree
      </text>
      <path d="M 0 -14 L -18 6 M 0 -14 L 18 6 M -18 6 L -30 24 M -18 6 L -8 24 M 18 6 L 8 24 M 18 6 L 30 24" />
      {nodes.map(([x, y]) => (
        <circle key={`${x}:${y}`} cx={x} cy={y} r={2.8} />
      ))}
    </g>
  )
}

function TensorSketch() {
  return (
    <g stroke={INK} strokeOpacity={0.18} strokeWidth={1.4} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <text
        x="-42"
        y="-28"
        fill={INK}
        fillOpacity={0.28}
        stroke="none"
        fontFamily={MONO}
        fontSize={8.5}
        letterSpacing="0.04em"
      >
        // tensor [3×3]
      </text>
      <path d="M -18 -16 H 18 V 20 H -18 Z M -6 -16 V 20 M 6 -16 V 20 M -18 -4 H 18 M -18 8 H 18" />
      <path d="M -24 -20 L -24 24 M 24 -20 L 24 24" />
    </g>
  )
}

function LatencySketch() {
  let wave = 'M -42 2'
  for (let i = 1; i <= 28; i += 1) {
    const t = i / 28
    const x = -42 + t * 84
    const y = 2 + Math.sin(t * Math.PI * 4) * 7
    wave += ` L ${x.toFixed(2)} ${y.toFixed(2)}`
  }

  return (
    <g stroke={INK} strokeOpacity={0.18} strokeWidth={1.4} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <text
        x="-44"
        y="-24"
        fill={INK}
        fillOpacity={0.28}
        stroke="none"
        fontFamily={MONO}
        fontSize={8.5}
        letterSpacing="0.04em"
      >
        // latency 12ms
      </text>
      <path d={wave} strokeDasharray="3 4" />
      <circle cx="-42" cy="2" r="1.6" fill={INK} fillOpacity={0.18} stroke="none" />
      <circle cx="42" cy="2" r="1.6" fill={INK} fillOpacity={0.18} stroke="none" />
    </g>
  )
}

function ExperienceLogSketch() {
  return (
    <g stroke={INK} strokeOpacity={0.18} strokeWidth={1.4} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <text
        x="-44"
        y="-26"
        fill={INK}
        fillOpacity={0.28}
        stroke="none"
        fontFamily={MONO}
        fontSize={8.5}
        letterSpacing="0.04em"
      >
        // git log
      </text>
      <path d="M -34 -14 V 24 M -34 -14 C -20 -14 -12 -18 0 -18 L 0 -2 C 0 4 -8 6 -34 6" />
      <circle cx="-34" cy="-14" r="2.8" />
      <circle cx="-34" cy="6" r="2.8" />
      <circle cx="-34" cy="24" r="2.8" />
      <circle cx="0" cy="-18" r="2.8" />
      <circle cx="0" cy="-2" r="2.8" />
      <path d="M 8 -10 H 38 M 8 0 H 30 M 8 10 H 36 M 8 20 H 24" strokeDasharray="2 4" />
    </g>
  )
}

function NotesSketch() {
  return (
    <g stroke={INK} strokeOpacity={0.18} strokeWidth={1.4} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <text
        x="-42"
        y="-26"
        fill={INK}
        fillOpacity={0.28}
        stroke="none"
        fontFamily={MONO}
        fontSize={8.5}
        letterSpacing="0.04em"
      >
        // notes
      </text>
      <path d="M -26 -16 H 26 V 26 H -26 Z" />
      <path d="M -26 -6 H 26" />
      <path d="M -16 2 H 16 M -16 10 H 18 M -16 18 H 8" />
      <circle cx="18" cy="18" r="2.2" />
    </g>
  )
}

function FloatingSketch({ item, smoothX, smoothY, reduce }) {
  const px = useTransform(smoothX, (value) => value * item.fx)
  const py = useTransform(smoothY, (value) => value * item.fy)
  const Art = item.Art

  return (
    <motion.g style={{ x: reduce ? 0 : px, y: reduce ? 0 : py }}>
      <g transform={`translate(${item.x.toFixed(2)} ${item.y.toFixed(2)}) scale(${item.scale})`}>
        <Art />
      </g>
    </motion.g>
  )
}

function ExtraPath({ item, progress, metrics, reduce }) {
  const range = useMemo(
    () => rangeForSpan(item.y0, item.y1, metrics),
    [item.y0, item.y1, metrics]
  )
  const dash = useTransform(progress, range, [1, 0], { clamp: true })

  return (
    <InkPath
      d={item.d}
      dash={reduce ? null : dash}
      opacity={item.opacity ?? 0.38}
      width={item.width ?? 1.7}
    />
  )
}

/* ── Path + layout builders ──────────────────────────────────── */

function createPathBuilder() {
  const points = []
  const push = (x, y) => {
    const last = points[points.length - 1]
    if (
      !last ||
      Math.abs(last[0] - x) > 0.05 ||
      Math.abs(last[1] - y) > 0.05
    ) {
      points.push([x, y])
    }
  }

  return {
    move: push,
    line: push,
    d() {
      return points
        .map(
          (p, i) =>
            `${i === 0 ? 'M' : 'L'} ${p[0].toFixed(2)} ${p[1].toFixed(2)}`
        )
        .join(' ')
    },
  }
}

function rangeFor(y, metrics) {
  const vh = metrics.vh
  const scrollable = Math.max(1, metrics.scrollable)
  const start = (y - vh * 0.85) / scrollable
  const end = (y - vh * 0.35) / scrollable

  if (end <= 0) return [end - 0.04, end]
  if (end > 1) {
    const span = Math.max(0.02, end - start)
    return [1 - span, 1]
  }
  return [start, end]
}

function rangeForSpan(y0, y1, metrics) {
  const vh = metrics.vh
  const scrollable = Math.max(1, metrics.scrollable)
  const start = clamp((Math.min(y0, y1) - vh * 0.5) / scrollable, 0, 1)
  const end = clamp((Math.max(y0, y1) - vh * 0.5) / scrollable, 0, 1)
  const span = Math.max(0.006, end - start)
  const from = clamp(start, 0, 1 - span)
  return [from, clamp(from + span, span, 1)]
}

function buildDesktop(metrics) {
  const a = Object.fromEntries(metrics.anchors.map((s) => [s.id, s]))
  const { width, contentLeft, contentRight, emailY } = metrics
  const leftX = Math.max(26, contentLeft * 0.5)
  const rightMargin = Math.max(0, width - contentRight)
  const rightX = contentRight + rightMargin * 0.5
  const scale = clamp(Math.min(contentLeft, rightMargin) / 192, 0.7, 1)
  const floatScale = clamp(Math.min(contentLeft, rightMargin) / 192, 0.55, 0.9)
  const span = rightX - leftX

  const startY = a.home.top + 160
  const b1 = a.about.top
  const b2 = a.projects.top
  const b3 = a.research.top
  const b4 = a.certificates.top
  const planeY = clamp(
    emailY ?? a.contact.top + 300,
    a.contact.top + 120,
    a.contact.top + a.contact.height - 80
  )
  const b = createPathBuilder()

  b.move(rightX, startY)
  b.line(rightX, b1 - 95)

  // Hero → About: spring coil, then a smooth sine crossing to the left.
  const coilR = 16 * scale
  for (let i = 1; i <= 56; i += 1) {
    const t = i / 56
    const angle = t * Math.PI * 4
    const x = rightX + Math.sin(angle) * coilR * (1 - 0.18 * t)
    const y =
      b1 - 95 + t * 48 - Math.cos(angle) * coilR * 0.55 + coilR * 0.55
    b.line(x, y)
  }

  const sineY0 = b1 - 47
  const sineY1 = b1 + 45
  for (let i = 1; i <= 120; i += 1) {
    const t = i / 120
    const x = rightX + (leftX - rightX) * t
    const y =
      sineY0 +
      (sineY1 - sineY0) * t +
      Math.sin(t * Math.PI * 5) * 12 * scale
    b.line(x, y)
  }

  // About → Skills: left margin, then PCB trace crossing to the right.
  b.line(leftX, b2 - 85)
  const pcb = [
    [leftX, b2 - 62],
    [leftX + span * 0.1, b2 - 62],
    [leftX + span * 0.1, b2 - 42],
    [leftX + span * 0.24, b2 - 42],
    [leftX + span * 0.3, b2 - 20],
    [leftX + span * 0.46, b2 - 20],
    [leftX + span * 0.46, b2 + 2],
    [leftX + span * 0.62, b2 + 2],
    [leftX + span * 0.68, b2 + 24],
    [leftX + span * 0.82, b2 + 24],
    [leftX + span * 0.88, b2 + 46],
    [rightX, b2 + 46],
    [rightX, b2 + 80],
  ]
  pcb.forEach(([x, y]) => b.line(x, y))
  const vias = [
    { x: leftX + span * 0.1, y: b2 - 62, r: 2.4 },
    { x: leftX + span * 0.46, y: b2 + 2, r: 2.4 },
    { x: leftX + span * 0.82, y: b2 + 24, r: 2.4 },
  ]

  // Projects: right margin, then heartbeat pulse crossing to the left.
  b.line(rightX, b3 - 80)
  const pulse = [
    [rightX, b3 - 30],
    [rightX - span * 0.08, b3 - 30],
    [rightX - span * 0.12, b3 - 10],
    [rightX - span * 0.16, b3 - 62],
    [rightX - span * 0.2, b3 - 18],
    [rightX - span * 0.24, b3 - 30],
    [rightX - span * 0.42, b3 - 30],
    [rightX - span * 0.46, b3 - 78],
    [rightX - span * 0.5, b3 - 4],
    [rightX - span * 0.54, b3 - 30],
    [rightX - span * 0.72, b3 - 30],
    [rightX - span * 0.76, b3 - 56],
    [rightX - span * 0.8, b3 - 18],
    [rightX - span * 0.84, b3 - 30],
    [leftX, b3 - 30],
    [leftX, b3 + 80],
  ]
  pulse.forEach(([x, y]) => b.line(x, y))

  // Research → Certificates: wide wave back to the right.
  b.line(leftX, b4 - 75)
  for (let i = 1; i <= 120; i += 1) {
    const t = i / 120
    const x = leftX + (rightX - leftX) * t
    const y =
      b4 - 75 + t * 150 + Math.sin(t * Math.PI * 4) * 18 * scale
    b.line(x, y)
  }

  // Certificates (right) → Experience (left): double-helix braid.
  const b5 = a.experience.top
  const braidY0 = b5 - 52
  const braidY1 = b5 + 48
  const braidAmp = 26 * scale
  b.line(rightX, braidY0)
  const braidB = createPathBuilder()
  braidB.line(rightX, braidY0)
  for (let i = 1; i <= 140; i += 1) {
    const t = i / 140
    const x = rightX + (leftX - rightX) * t
    const cy = braidY0 + (braidY1 - braidY0) * t
    const strand =
      Math.sin(t * Math.PI * 4) * Math.sin(t * Math.PI) * braidAmp
    b.line(x, cy + strand)
    braidB.line(x, cy - strand)
  }
  const extras = [
    {
      id: 'braid',
      d: braidB.d(),
      y0: braidY0,
      y1: braidY1,
      opacity: 0.38,
      width: 1.7,
    },
  ]

  // Experience (left) → Education (right): three ascending architectural
  // steps (SSC → HSC → B.Sc.) crossing the gap.
  const b6 = a.education.top
  const stepBase = b6 + 26
  const rise = 30
  const step1 = leftX + span * 0.24
  const step2 = leftX + span * 0.5
  const step3 = leftX + span * 0.76
  b.line(leftX, stepBase)
  const stair = [
    [step1, stepBase],
    [step1, stepBase - rise],
    [step2, stepBase - rise],
    [step2, stepBase - 2 * rise],
    [step3, stepBase - 2 * rise],
    [step3, stepBase - 3 * rise],
    [rightX, stepBase - 3 * rise],
  ]
  stair.forEach(([x, y]) => b.line(x, y))

  // Education (right) → Contact: wide cross-page slingshot arc, then a full
  // 360° loop-de-loop before launching into the paper plane.
  const b7 = a.contact.top
  const slingY0 = b7 - 86
  const slingY1 = b7 + 86
  b.line(rightX, slingY0)
  const xMin = leftX + span * 0.15
  for (let i = 1; i <= 120; i += 1) {
    const t = i / 120
    const wave = Math.pow(Math.sin(Math.PI * t), 1.4)
    const x = rightX - (rightX - xMin) * wave
    const y = slingY0 + (slingY1 - slingY0) * t
    b.line(x, y)
  }
  const loopR = clamp(rightMargin * 0.22, 12, 38)
  const loopCy = slingY1 + 26 + loopR
  b.line(rightX, loopCy)
  for (let i = 1; i <= 96; i += 1) {
    const t = i / 96
    const angle = t * Math.PI * 2
    b.line(
      rightX - loopR + Math.cos(angle) * loopR,
      loopCy + Math.sin(angle) * loopR
    )
  }
  b.line(rightX, planeY)

  const motifs = [
    { id: 'hero', x: rightX, y: startY, scale, Art: HeroBracesMotif, compact: false },
    { id: 'skills', x: leftX, y: a.skills.top + 150, scale, Art: SkillsDatabaseMotif, compact: false },
    { id: 'projects', x: rightX, y: a.projects.top + 180, scale, Art: ProjectsNeuralHubMotif, compact: false },
    { id: 'research', x: leftX, y: a.research.top + 170, scale, Art: ResearchLossMotif, compact: false },
    { id: 'certificates', x: rightX, y: a.certificates.top + 180, scale, Art: CertificatesGridMotif, compact: false },
    { id: 'experience', x: leftX, y: a.experience.top + 120, scale, Art: ExperienceGitGraphMotif, compact: false },
    { id: 'education', x: rightX, y: a.education.top + 110, scale, Art: EducationBookMotif, compact: false },
    { id: 'contact', x: rightX, y: planeY, scale, Art: ContactPlaneMotif, compact: false },
  ]

  const floating = [
    { id: 'terminal', x: leftX, y: a.home.top + 230, scale: floatScale, Art: TerminalSketch, fx: 0.8, fy: 0.7 },
    { id: 'tree', x: rightX, y: a.skills.top + 320, scale: floatScale, Art: BinaryTreeSketch, fx: -0.8, fy: 0.8 },
    { id: 'tensor', x: leftX, y: a.projects.top + 500, scale: floatScale, Art: TensorSketch, fx: 0.8, fy: -0.75 },
    { id: 'latency', x: rightX, y: a.research.top + a.research.height - 170, scale: floatScale, Art: LatencySketch, fx: -0.85, fy: -0.7 },
    { id: 'experience-log', x: rightX, y: a.experience.top + 300, scale: floatScale, Art: ExperienceLogSketch, fx: -0.8, fy: 0.75 },
    { id: 'notes', x: leftX, y: a.education.top + 300, scale: floatScale, Art: NotesSketch, fx: 0.8, fy: -0.7 },
  ]

  return {
    mode: 'desktop',
    path: b.d(),
    extras,
    strokeWidth: 1.9,
    penR: 5,
    vias,
    motifs,
    micro: [],
    floating,
  }
}

function buildTablet(metrics) {
  const a = Object.fromEntries(metrics.anchors.map((s) => [s.id, s]))
  const { width, contentRight, emailY } = metrics
  const rightMargin = Math.max(0, width - contentRight)
  const rightX = contentRight + Math.max(14, rightMargin * 0.5)
  const scale = clamp(rightMargin / 96, 0.34, 0.62)
  const amp = Math.min(7, rightMargin * 0.18)
  const startY = a.home.top + 110
  const planeY = clamp(
    emailY ?? a.contact.top + 300,
    a.contact.top + 100,
    a.contact.top + a.contact.height - 80
  )
  const loopR = Math.max(10, 24 * scale)
  const waveX = (y) =>
    rightX + Math.sin(((y - startY) / 150) * Math.PI * 2) * amp

  const b = createPathBuilder()
  b.move(waveX(startY), startY)
  const endWaveY = planeY + loopR * 2
  const steps = Math.max(120, Math.ceil((endWaveY - startY) / 10))
  for (let i = 1; i <= steps; i += 1) {
    const y = startY + (endWaveY - startY) * (i / steps)
    b.line(waveX(y), y)
  }

  const cx = waveX(endWaveY)
  const cy = planeY + loopR
  for (let i = 1; i <= 70; i += 1) {
    const t = i / 70
    const angle = Math.PI / 2 - t * Math.PI * 3
    b.line(cx + Math.cos(angle) * loopR, cy + Math.sin(angle) * loopR)
  }

  const anchors = {
    hero: a.home.top + 110,
    skills: a.skills.top + 140,
    projects: a.projects.top + 150,
    research: a.research.top + 150,
    certificates: a.certificates.top + 160,
    experience: a.experience.top + 110,
    education: a.education.top + 110,
  }

  const motifs = [
    { id: 'hero', x: waveX(anchors.hero), y: anchors.hero, scale, Art: HeroBracesMotif, compact: true },
    { id: 'skills', x: waveX(anchors.skills), y: anchors.skills, scale, Art: SkillsDatabaseMotif, compact: true },
    { id: 'projects', x: waveX(anchors.projects), y: anchors.projects, scale, Art: ProjectsNeuralHubMotif, compact: true },
    { id: 'research', x: waveX(anchors.research), y: anchors.research, scale, Art: ResearchLossMotif, compact: true },
    { id: 'certificates', x: waveX(anchors.certificates), y: anchors.certificates, scale, Art: CertificatesGridMotif, compact: true },
    { id: 'experience', x: waveX(anchors.experience), y: anchors.experience, scale, Art: ExperienceGitGraphMotif, compact: true },
    { id: 'education', x: waveX(anchors.education), y: anchors.education, scale, Art: EducationBookMotif, compact: true },
    { id: 'contact', x: cx, y: planeY, scale, Art: ContactPlaneMotif, compact: true },
  ]

  return {
    mode: 'tablet',
    path: b.d(),
    extras: [],
    strokeWidth: 1.9,
    penR: 4.5,
    vias: [],
    motifs,
    micro: [],
    floating: [],
  }
}

function buildMobile(metrics) {
  const a = Object.fromEntries(metrics.anchors.map((s) => [s.id, s]))
  const { width } = metrics
  const centerX = width - 8
  const startY = a.home.top + 100
  const planeY = a.contact.top
  const waveX = (y) =>
    centerX + Math.sin(((y - startY) / 70) * Math.PI * 2) * 2.2

  const b = createPathBuilder()
  b.move(waveX(startY), startY)
  const steps = Math.max(120, Math.ceil((planeY - startY) / 12))
  for (let i = 1; i <= steps; i += 1) {
    const y = startY + (planeY - startY) * (i / steps)
    b.line(waveX(y), y)
  }

  const micro = [
    { id: 'braces', x: waveX(a.about.top), y: a.about.top, Art: MicroBraces },
    { id: 'loss', x: waveX(a.certificates.top), y: a.certificates.top, Art: MicroLoss },
    { id: 'plane', x: waveX(planeY), y: planeY, Art: MicroPlane },
  ]

  return {
    mode: 'mobile',
    path: b.d(),
    extras: [],
    strokeWidth: 1.9,
    penR: 3.5,
    vias: [],
    motifs: [],
    micro,
    floating: [],
  }
}

function buildLayout(metrics) {
  if (
    !metrics.ready ||
    metrics.width < 1 ||
    metrics.height < 1 ||
    !metrics.anchors.length
  ) {
    return null
  }
  if (metrics.width >= 1200) return buildDesktop(metrics)
  if (metrics.width >= 768) return buildTablet(metrics)
  return buildMobile(metrics)
}

/* ── Component ───────────────────────────────────────────────── */

export default function MarginThread() {
  const reduce = useReducedMotion()
  const [finePointer, setFinePointer] = useState(false)
  const [metrics, setMetrics] = useState({
    ready: false,
    width: 0,
    height: 0,
    vh: 0,
    scrollable: 1,
    anchors: [],
    contentLeft: 0,
    contentRight: 0,
    emailY: null,
  })

  const { scrollYProgress } = useScroll()
  const springProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  })

  const layout = useMemo(() => buildLayout(metrics), [metrics])

  const pathRef = useRef(null)
  const penRef = useRef(null)
  const tableRef = useRef(null)
  const updateRef = useRef(() => {})

  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const smoothX = useSpring(pointerX, {
    stiffness: 90,
    damping: 20,
    mass: 0.6,
  })
  const smoothY = useSpring(pointerY, {
    stiffness: 90,
    damping: 20,
    mass: 0.6,
  })

  const updatePen = () => {
    const path = pathRef.current
    const table = tableRef.current
    if (!path || !table) return

    if (reduce) {
      path.style.strokeDashoffset = '0'
      return
    }

    const p = clamp(springProgress.get(), 0, 1)
    const scrollY = p * metrics.scrollable
    // Keep the active pen tip near the vertical middle of the viewport.
    const centerY = scrollY + metrics.vh * 0.5
    const maxY = table.maxY
    // If the path ends below the viewport centre at max scroll, ease the
    // target toward the path's furthest point so the final loop completes.
    const overflow = Math.max(
      0,
      maxY - (metrics.scrollable + metrics.vh * 0.5)
    )
    // Hold the pen at the viewport centre, then ease the remaining path in
    // near the end so the flight loop finishes cleanly.
    const tail = clamp((p - 0.75) / 0.25, 0, 1)
    const targetY = Math.min(maxY, centerY + overflow * tail * tail)
    const samples = table.samples
    let lo = 0
    let hi = samples.length - 1
    let idx = 0
    while (lo <= hi) {
      const mid = (lo + hi) >> 1
      if (samples[mid][0] <= targetY) {
        idx = mid
        lo = mid + 1
      } else {
        hi = mid - 1
      }
    }

    const length = samples[idx][1]
    path.style.strokeDashoffset = String(1 - length / table.total)

    const pen = penRef.current
    if (pen) {
      const point = path.getPointAtLength(length)
      pen.setAttribute('cx', point.x.toFixed(2))
      pen.setAttribute('cy', point.y.toFixed(2))
      pen.setAttribute('opacity', '1')
    }
  }
  updateRef.current = updatePen

  useMotionValueEvent(springProgress, 'change', () => updateRef.current())

  useLayoutEffect(() => {
    const main = document.getElementById('main')
    if (!main) return
    const sections = [...main.querySelectorAll('section[id]')]
    if (!sections.length) return

    let cancelled = false
    let frame = 0

    const measure = () => {
      if (cancelled) return
      const mainRect = main.getBoundingClientRect()
      const width = document.documentElement.clientWidth
      const vh = window.innerHeight
      const first = sections[0]
      const firstRect = first.getBoundingClientRect()
      const cs = getComputedStyle(first)
      const contentLeft =
        Math.round((firstRect.left + parseFloat(cs.paddingLeft || '0')) * 100) /
        100
      const contentRight =
        Math.round(
          (firstRect.right - parseFloat(cs.paddingRight || '0')) * 100
        ) / 100
      const anchors = sections.map((section) => {
        const rect = section.getBoundingClientRect()
        return {
          id: section.id,
          top: Math.round(rect.top - mainRect.top),
          height: Math.round(rect.height),
        }
      })
      const height = Math.ceil(mainRect.height)
      const scrollable = Math.max(
        1,
        document.documentElement.scrollHeight - vh
      )
      const email = document.querySelector('#contact a[href^="mailto:"]')
      const emailRect = email?.getBoundingClientRect()
      const emailY = emailRect
        ? Math.round(emailRect.top + emailRect.height / 2 - mainRect.top)
        : null

      setMetrics((previous) => {
        if (
          previous.ready &&
          previous.width === width &&
          previous.height === height &&
          previous.vh === vh &&
          previous.scrollable === scrollable &&
          previous.contentLeft === contentLeft &&
          previous.contentRight === contentRight &&
          previous.emailY === emailY &&
          JSON.stringify(previous.anchors) === JSON.stringify(anchors)
        ) {
          return previous
        }
        return {
          ready: true,
          width,
          height,
          vh,
          scrollable,
          anchors,
          contentLeft,
          contentRight,
          emailY,
        }
      })
    }

    const schedule = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(measure)
    }

    schedule()
    const observer =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(schedule)
        : null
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
  }, [])

  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine)')
    const update = () => setFinePointer(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])

  const mode = layout?.mode ?? 'mobile'

  useEffect(() => {
    if (mode !== 'desktop' || reduce || !finePointer) {
      pointerX.set(0)
      pointerY.set(0)
      return
    }

    const onMove = (event) => {
      const nx = (event.clientX / Math.max(1, window.innerWidth) - 0.5) * 2
      const ny = (event.clientY / Math.max(1, window.innerHeight) - 0.5) * 2
      pointerX.set(nx * 15)
      pointerY.set(ny * 15)
    }
    const onLeave = () => {
      pointerX.set(0)
      pointerY.set(0)
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    document.documentElement.addEventListener('mouseleave', onLeave)

    return () => {
      window.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('mouseleave', onLeave)
      pointerX.set(0)
      pointerY.set(0)
    }
  }, [mode, reduce, finePointer, pointerX, pointerY])

  useLayoutEffect(() => {
    const path = pathRef.current
    if (!path || !layout) {
      tableRef.current = null
      return
    }

    const total = path.getTotalLength()
    if (!total || !Number.isFinite(total)) {
      tableRef.current = null
      return
    }

    const steps = clamp(Math.ceil(total / 8), 240, 1500)
    const samples = []
    let maxY = -Infinity
    for (let i = 0; i <= steps; i += 1) {
      const length = (i / steps) * total
      const point = path.getPointAtLength(length)
      if (point.y > maxY) maxY = point.y
      samples.push([maxY, length])
    }

    tableRef.current = { total, samples, maxY }
    updateRef.current()
  }, [
    layout,
    reduce,
    metrics.width,
    metrics.height,
    metrics.vh,
    metrics.scrollable,
  ])

  if (!layout) return null

  return (
    <svg
      aria-hidden="true"
      focusable="false"
      role="presentation"
      width={metrics.width}
      height={metrics.height}
      viewBox={`0 0 ${metrics.width} ${metrics.height}`}
      fill="none"
      className="pointer-events-none absolute left-0 top-0 z-0"
    >
      <path
        ref={pathRef}
        d={layout.path}
        fill="none"
        stroke={INK}
        strokeOpacity={0.42}
        strokeWidth={layout.strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
        pathLength={reduce ? undefined : 1}
        strokeDasharray={reduce ? undefined : '1 1'}
        style={{ strokeDashoffset: reduce ? 0 : 1 }}
      />

      {layout.extras.map((item) => (
        <ExtraPath
          key={item.id}
          item={item}
          progress={scrollYProgress}
          metrics={metrics}
          reduce={reduce}
        />
      ))}

      {layout.vias.map((via, i) => (
        <circle
          key={i}
          cx={via.x}
          cy={via.y}
          r={via.r}
          fill={PAPER}
          stroke={INK}
          strokeOpacity={0.42}
          strokeWidth={1.7}
        />
      ))}

      {!reduce && (
        <circle
          ref={penRef}
          cx={0}
          cy={0}
          r={layout.penR}
          fill={ACCENT}
          opacity={0}
        />
      )}

      {layout.motifs.map((item) => {
        const Art = item.Art
        return (
          <MotifGroup
            key={item.id}
            x={item.x}
            y={item.y}
            scale={item.scale}
            progress={scrollYProgress}
            range={rangeFor(item.y, metrics)}
            reduce={reduce}
          >
            {(dash) => (
              <Art
                dash={dash}
                compact={item.compact}
                {...(item.artProps || {})}
              />
            )}
          </MotifGroup>
        )
      })}

      {layout.micro.map((item) => {
        const Art = item.Art
        return (
          <MotifGroup
            key={item.id}
            x={item.x}
            y={item.y}
            scale={1}
            progress={scrollYProgress}
            range={rangeFor(item.y, metrics)}
            reduce={reduce}
          >
            {(dash) => <Art dash={dash} />}
          </MotifGroup>
        )
      })}

      {layout.mode === 'desktop' &&
        layout.floating.map((item) => (
          <FloatingSketch
            key={item.id}
            item={item}
            smoothX={smoothX}
            smoothY={smoothY}
            reduce={reduce}
          />
        ))}
    </svg>
  )
}
