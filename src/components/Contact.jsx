import { useEffect, useRef, useState } from 'react'
import Section from './Section'
import { profile, socials } from '../data/content'
import { ArrowUpRight, CheckIcon, CopyIcon } from './Icons'

// Sign-off, not a card: one statement, the address set as the largest thing
// in the section, then the other channels as plain labelled lines.
export default function Contact() {
  const channels = socials.filter((s) => s.icon !== 'mail')
  const [copied, setCopied] = useState(false)
  const timer = useRef(null)

  useEffect(() => () => clearTimeout(timer.current), [])

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
    } catch {
      const input = document.createElement('textarea')
      input.value = profile.email
      input.setAttribute('readonly', '')
      input.style.position = 'fixed'
      input.style.opacity = '0'
      document.body.appendChild(input)
      input.select()
      document.execCommand('copy')
      document.body.removeChild(input)
    }
    setCopied(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setCopied(false), 2000)
  }

  return (
    <Section id="contact" title="Let's build something">
      <p className="measure text-[1.25rem] leading-relaxed text-ink">
        Whether it's a research collaboration, an ML project, or just a good conversation
        about AI — my inbox is always open.
      </p>

      <div className="mt-9 flex flex-wrap items-center gap-x-4 gap-y-3">
        <a
          href={`mailto:${profile.email}`}
          className="group inline-flex flex-wrap items-baseline gap-x-4 gap-y-2 font-display text-[clamp(1.375rem,3.4vw,2.375rem)] leading-none text-ink"
        >
          <span className="border-b border-rule pb-2 transition-colors duration-150 group-hover:border-accent">
            {profile.email}
          </span>
          <ArrowUpRight
            width={22}
            height={22}
            className="mb-2 shrink-0 text-ink-muted transition-all duration-150 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent"
          />
        </a>

        <button
          type="button"
          onClick={copyEmail}
          aria-label="Copy email address"
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-rule text-ink-muted transition-colors duration-150 hover:border-ink hover:text-ink focus-visible:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          {copied ? (
            <CheckIcon width={16} height={16} aria-hidden="true" />
          ) : (
            <CopyIcon width={16} height={16} aria-hidden="true" />
          )}
        </button>
        <span
          aria-live="polite"
          className={`meta w-12 transition-opacity duration-150 ${
            copied ? 'opacity-100' : 'opacity-0'
          }`}
        >
          {copied ? 'Copied' : ''}
        </span>
      </div>

      <ul className="mt-12 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-rule pt-6 sm:flex sm:flex-wrap sm:gap-x-12">
        {channels.map((s) => (
          <li key={s.label}>
            <a
              href={s.url}
              target={s.url.startsWith('tel:') ? undefined : '_blank'}
              rel="noreferrer"
              className="group flex min-h-[44px] flex-col justify-center"
            >
              <span className="meta block">{s.label}</span>
              <span className="mt-1 block text-sm text-ink-secondary underline decoration-transparent underline-offset-4 transition-colors duration-150 group-hover:text-ink group-hover:decoration-accent">
                {s.handle}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </Section>
  )
}
