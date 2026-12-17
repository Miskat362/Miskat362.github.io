import Section from './Section'
import { profile, socials } from '../data/content'
import { ArrowUpRight } from './Icons'

// Sign-off, not a card: one statement, the address set as the largest thing
// in the section, then the other channels as plain labelled lines.
export default function Contact() {
  const channels = socials.filter((s) => s.icon !== 'mail')

  return (
    <Section id="contact" title="Let's build something">
      <p className="measure text-[1.25rem] leading-relaxed text-ink">
        Whether it's a research collaboration, an ML project, or just a good conversation
        about AI — my inbox is always open.
      </p>

      <a
        href={`mailto:${profile.email}`}
        className="group mt-9 inline-flex flex-wrap items-baseline gap-x-4 gap-y-2 font-display text-[clamp(1.375rem,3.4vw,2.375rem)] leading-none text-ink"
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
