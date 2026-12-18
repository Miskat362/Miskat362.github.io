import { useState } from 'react'
import Section from './Section'
import Slideshow from './Slideshow'
import { projects } from '../data/content'
import { ArrowUpRight, GitHubIcon } from './Icons'

const INITIAL_VISIBLE = 5

export default function Projects() {
  const [showAll, setShowAll] = useState(false)
  const visibleProjects = showAll
    ? projects
    : projects.slice(0, INITIAL_VISIBLE)
  const canToggle = projects.length > INITIAL_VISIBLE

  return (
    <Section id="projects" title="Projects">
      <ul id="projects-list" className="border-b border-rule">
        {visibleProjects.map((p) => (
          <li
            key={p.title}
            className="group relative grid gap-4 border-t border-rule py-6 md:grid-cols-12 md:gap-8 md:py-7"
          >
            <div className="md:col-span-3">
              <Slideshow images={p.images} alt={p.title} />
            </div>

            <div className="md:col-span-9 md:pr-10">
              <h3 className="text-[1.5rem] leading-snug text-ink">
                <a
                  href={p.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${p.title} on GitHub (opens in a new tab)`}
                  className="after:absolute after:inset-0 hover:underline hover:decoration-accent hover:decoration-1 hover:underline-offset-4 focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-accent"
                >
                  {p.title}
                  <ArrowUpRight
                    width={14}
                    height={14}
                    aria-hidden="true"
                    className="ml-1 inline-block align-baseline md:hidden"
                  />
                </a>
              </h3>

              <p className="measure mt-2 text-[0.9375rem] leading-relaxed text-ink-secondary">
                {p.description}
              </p>

              <p className="mt-3 font-mono text-xs text-ink-muted">
                {p.tags.join(' · ')}
              </p>
            </div>

            <ArrowUpRight
              width={18}
              height={18}
              aria-hidden="true"
              className="absolute right-0 top-8 hidden shrink-0 text-ink-muted transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 md:block"
            />
          </li>
        ))}
      </ul>

      {canToggle && (
        <div className="mt-6">
          <button
            type="button"
            onClick={() => setShowAll((value) => !value)}
            aria-expanded={showAll}
            aria-controls="projects-list"
            className="group inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-ink-muted underline decoration-rule decoration-1 underline-offset-4 transition-colors duration-150 hover:text-ink hover:decoration-accent focus-visible:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            {showAll ? 'Show fewer' : `Show all ${projects.length} projects`}
            <span
              aria-hidden="true"
              className={`font-mono text-[13px] leading-none transition-transform duration-150 ${
                showAll ? 'group-hover:-translate-y-0.5' : 'group-hover:translate-y-0.5'
              }`}
            >
              {showAll ? '↑' : '↓'}
            </span>
          </button>
        </div>
      )}

      <div className="mt-10">
        <a
          href="https://github.com/Miskat362"
          target="_blank"
          rel="noreferrer"
          className="group inline-flex min-h-[44px] items-center gap-2.5 border border-rule px-5 py-2.5 text-sm font-medium text-ink transition-colors duration-150 hover:border-ink"
        >
          <GitHubIcon width={16} height={16} />
          All repositories
          <ArrowUpRight
            width={15}
            height={15}
            className="transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </a>
      </div>
    </Section>
  )
}
