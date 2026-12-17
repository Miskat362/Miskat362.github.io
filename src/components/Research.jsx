import Section from './Section'
import { research, profile } from '../data/content'
import { ArrowUpRight } from './Icons'

// Render an author list, marking the site owner. A trailing '*' in the source
// marks the corresponding author and is kept as a small superscript + note.
function Authors({ authors = [] }) {
  const hasCorresponding = authors.some((raw) => /\*+$/.test(raw.trim()))

  return (
    <>
      <p className="mt-3 text-sm leading-relaxed text-ink-muted">
        {authors.map((raw, i) => {
          const marked = /\*+$/.test(raw.trim())
          const name = raw.trim().replace(/\*+$/, '').trim()
          const isMe = name.toLowerCase().includes(profile.firstName.toLowerCase())
          return (
            <span key={`${raw}-${i}`}>
              {isMe ? (
                <strong className="font-medium text-ink">{name}</strong>
              ) : (
                name
              )}
              {marked && (
                <sup className="ml-0.5 text-accent" aria-hidden="true">
                  *
                </sup>
              )}
              {i < authors.length - 1 ? ', ' : ''}
            </span>
          )
        })}
      </p>
      {hasCorresponding && (
        <p className="mt-1.5 text-xs text-ink-muted">* Corresponding author</p>
      )}
    </>
  )
}

// Two accepted papers read as citations, not cards: status and year in the
// margin, the record itself in the text column.
export default function Research() {
  if (!research || research.length === 0) return null

  return (
    <Section id="research" title="Research">
      <ol className="border-b border-rule">
        {research.map((r) => (
          <li
            key={r.title}
            className="grid gap-3 border-t border-rule py-8 md:grid-cols-12 md:gap-8 md:py-10"
          >
            <p className="meta md:col-span-3 md:pt-2">
              {r.status && <span className="text-accent">{r.status}</span>}
              {r.status && r.year && ' · '}
              {r.year}
            </p>

            <div className="md:col-span-9">
              <h3 className="text-[1.4375rem] leading-snug text-ink">
                {r.title}
              </h3>

              <Authors authors={r.authors} />

              {r.venue && (
                <p className="mt-2 text-sm italic leading-relaxed text-ink-muted">
                  {r.venue}
                </p>
              )}

              {r.abstract && (
                <p className="measure mt-4 text-[0.9375rem] leading-relaxed text-ink-secondary">
                  {r.abstract}
                </p>
              )}

              {r.tags?.length > 0 && (
                <p className="meta mt-4">{r.tags.join(' · ')}</p>
              )}

              {r.url && (
                <a
                  href={r.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-ink underline decoration-rule decoration-1 underline-offset-4 transition-colors duration-150 hover:decoration-accent"
                >
                  Read paper
                  <ArrowUpRight
                    width={14}
                    height={14}
                    className="transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>
              )}
            </div>
          </li>
        ))}
      </ol>

      <div className="mt-6 flex flex-wrap items-baseline gap-x-6 gap-y-2">
        <p className="text-sm text-ink-muted">
          Published as{' '}
          <span className="font-medium text-ink">Md Miskat Ahmmed Emon</span>.
        </p>
        {profile.orcid && (
          <a
            href={`https://orcid.org/${profile.orcid}`}
            target="_blank"
            rel="noreferrer"
            className="text-sm text-ink-muted underline decoration-rule underline-offset-4 transition-colors hover:text-ink hover:decoration-accent"
          >
            ORCID {profile.orcid}
          </a>
        )}
      </div>
    </Section>
  )
}
