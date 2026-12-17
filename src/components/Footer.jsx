import { profile } from '../data/content'
import { ArrowUp } from './Icons'

// Footer: copyright and the way back to the top.
export default function Footer() {
  return (
    <footer className="border-t border-rule">
      <div className="mx-auto flex w-full max-w-[1120px] flex-col gap-3 px-5 py-8 text-[13px] text-ink-muted sm:flex-row sm:items-baseline sm:justify-between sm:gap-8 sm:px-8">
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault()
            window.scrollTo({
              top: 0,
              behavior: window.matchMedia('(prefers-reduced-motion: reduce)')
                .matches
                ? 'auto'
                : 'smooth',
            })
          }}
          className="group inline-flex min-h-[44px] items-center gap-1.5 transition-colors duration-150 hover:text-ink"
        >
          Back to top
          <ArrowUp
            width={13}
            height={13}
            className="transition-transform duration-150 group-hover:-translate-y-0.5"
          />
        </a>
      </div>
    </footer>
  )
}
