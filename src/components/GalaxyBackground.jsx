// Static, calm backdrop — gradient wash + soft nebula glow + vignette.
// (The animated 3D galaxy was removed.)
export default function GalaxyBackground() {
  return (
    <div className="fixed inset-0 -z-10">
      {/* Base gradient wash */}
      <div
        className="absolute inset-0"
        style={{ background: 'radial-gradient(ellipse at top, #1a0f3d 0%, #0a0620 45%, #05010f 100%)' }}
      />

      {/* Nebula blobs */}
      <div className="absolute left-1/4 top-1/4 h-[40rem] w-[40rem] -translate-x-1/2 rounded-full bg-galaxy-violet/20 blur-[120px]" />
      <div className="absolute right-1/4 bottom-1/4 h-[32rem] w-[32rem] translate-x-1/2 rounded-full bg-galaxy-cyan/10 blur-[120px]" />

      {/* Vignette for depth */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: 'radial-gradient(ellipse at center, transparent 40%, #05010f 100%)' }}
      />
    </div>
  )
}
