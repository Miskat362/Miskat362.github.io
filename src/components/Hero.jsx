import { motion, useReducedMotion } from 'framer-motion'
import { profile, socials } from '../data/content'
import { ArrowUpRight } from './Icons'

const EASE = [0.2, 0.6, 0.2, 1]

export default function Hero() {
  const reduce = useReducedMotion()

  // One authored entrance for the masthead. Nothing loops.
  const rise = (delay) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 10 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, ease: EASE, delay },
        }

  const contactLinks = socials.filter((s) => s.icon !== 'phone')

  return (
    <section
      id="home"
      className="mx-auto flex min-h-[88vh] w-full max-w-[1120px] items-center px-5 pb-14 pt-24 sm:px-8 md:min-h-screen md:pt-28"
    >
      <div className="grid w-full items-start gap-12 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-7">
          <motion.p {...rise(0)} className="meta">
            {profile.status}
          </motion.p>

          <motion.h1
            {...rise(0.06)}
            className="mt-5 text-[clamp(3rem,7vw,5.5rem)] text-ink"
          >
            {profile.name}
          </motion.h1>

          <motion.p
            {...rise(0.12)}
            className="mt-4 text-[1.25rem] font-medium leading-snug text-ink"
          >
            {profile.role}
          </motion.p>

          <motion.p
            {...rise(0.18)}
            className="measure mt-5 text-[1.0625rem] leading-relaxed text-ink-secondary"
          >
            {profile.tagline}
          </motion.p>

          <motion.div {...rise(0.24)} className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 bg-ink px-5 py-3 text-sm font-medium text-paper transition-colors duration-150 hover:bg-ink-secondary"
            >
              View projects
              <ArrowUpRight
                width={15}
                height={15}
                className="transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
            {profile.resumeUrl && (
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-ink underline decoration-rule decoration-1 underline-offset-4 transition-colors duration-150 hover:decoration-accent"
              >
                Download resume
                <ArrowUpRight
                  width={15}
                  height={15}
                  className="transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
            )}
          </motion.div>

          <motion.div {...rise(0.3)} className="mt-10 border-t border-rule pt-5">
            <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
              {contactLinks.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.url}
                    target={s.url.startsWith('mailto:') ? undefined : '_blank'}
                    rel="noreferrer"
                    className="inline-flex items-center py-3 -my-3 text-sm text-ink-muted transition-colors duration-150 hover:text-ink"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        <motion.figure {...rise(0.1)} className="md:col-span-4 md:col-start-9">
          <img
            src="/profile.webp"
            alt={`Portrait of ${profile.name}`}
            className="aspect-[4/5] w-full border border-rule object-cover"
          />
          <figcaption className="mt-3 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <span className="meta">{profile.location}</span>
            <a
              href={`mailto:${profile.email}`}
              className="meta transition-colors duration-150 hover:text-ink"
            >
              {profile.email}
            </a>
          </figcaption>
        </motion.figure>
      </div>
    </section>
  )
}
