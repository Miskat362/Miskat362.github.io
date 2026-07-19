import { useTheme } from '../theme/ThemeContext'

// Static, calm backdrop — gradient wash + soft nebula glow + vignette.
// (The animated 3D galaxy was removed.)
const PALETTES = {
  dark: {
    wash: 'radial-gradient(ellipse at top, #1a0f3d 0%, #0a0620 45%, #05010f 100%)',
    vignette: 'radial-gradient(ellipse at center, transparent 40%, #05010f 100%)',
    blobA: 'bg-galaxy-violet/20',
    blobB: 'bg-galaxy-cyan/10',
  },
  light: {
    wash: 'radial-gradient(ellipse at top, #f6f7ff 0%, #e9ecfb 45%, #dfe3f7 100%)',
    vignette: 'radial-gradient(ellipse at center, transparent 55%, #d6dbf2 100%)',
    blobA: 'bg-galaxy-violet/15',
    blobB: 'bg-galaxy-cyan/15',
  },
}

export default function GalaxyBackground() {
  const { theme } = useTheme()
  const palette = PALETTES[theme] || PALETTES.dark

  return (
    <div className="fixed inset-0 -z-10">
      {/* Base gradient wash */}
      <div
        className="absolute inset-0 transition-[background] duration-500"
        style={{ background: palette.wash }}
      />

      {/* Nebula blobs */}
      <div
        className={`absolute left-1/4 top-1/4 h-[40rem] w-[40rem] -translate-x-1/2 rounded-full ${palette.blobA} blur-[120px]`}
      />
      <div
        className={`absolute right-1/4 bottom-1/4 h-[32rem] w-[32rem] translate-x-1/2 rounded-full ${palette.blobB} blur-[120px]`}
      />

      {/* Vignette for depth */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: palette.vignette }}
      />
    </div>
  )
}
