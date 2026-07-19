import { profile } from '../data/content'

export default function Footer() {
  return (
    <footer className="relative border-t border-line/5 px-6 py-10">
      {/* Solid ground so the fixed galaxy doesn't peek through below the page.
          Fades in from the top for a clean transition, opaque at the bottom. */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 -top-24"
        style={{
          background:
            'linear-gradient(to bottom, transparent, var(--page-bg) 60%, var(--page-bg))',
        }}
      />
      <div className="relative mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-sm text-mist/50 sm:flex-row">
        <p>
          © {new Date().getFullYear()} {profile.name}. Crafted among the stars.
        </p>
        <p className="font-mono">
          Built with ☕ X ❤️ using React · Vite · Framer Motion
        </p>
      </div>
    </footer>
  )
}
