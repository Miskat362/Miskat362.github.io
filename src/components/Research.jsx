import { motion } from 'framer-motion'
import Section from './Section'
import { research, profile } from '../data/content'
import { PaperIcon, ArrowUpRight, OrcidIcon } from './Icons'

const statusStyle = {
  Published: 'text-galaxy-cyan border-galaxy-cyan/40 bg-galaxy-cyan/10',
  Accepted: 'text-galaxy-pink border-galaxy-pink/40 bg-galaxy-pink/10',
  'Under Review': 'text-galaxy-violet border-galaxy-violet/40 bg-galaxy-violet/10',
}

// Render an author list, bolding the site owner. Any trailing '*' in the
// source is stripped out (no corresponding-author markers shown).
function Authors({ authors = [] }) {
  return (
    <p className="text-sm leading-relaxed text-mist/70">
      {authors.map((raw, i) => {
        const name = raw.trim().replace(/\*+$/, '').trim()
        // Match on the owner's given name so "Md Miskat Ahmmed Emon" is bolded
        // even though profile.name is just "Miskat Ahmmed".
        const isMe = name.toLowerCase().includes(profile.firstName.toLowerCase())
        return (
          <span key={`${raw}-${i}`}>
            {isMe ? (
              <strong className="font-semibold text-ink">{name}</strong>
            ) : (
              name
            )}
            {i < authors.length - 1 ? ', ' : ''}
          </span>
        )
      })}
    </p>
  )
}

export default function Research() {
  if (!research || research.length === 0) return null

  return (
    <Section id="research" eyebrow="Publications & activity" title="Research">
      <div className="mx-auto grid max-w-4xl gap-6">
        {research.map((r, i) => (
          <motion.article
            key={r.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
            className="group relative overflow-hidden rounded-3xl glass glow-border p-6 md:p-8"
          >
            <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-gradient-to-br from-galaxy-violet/15 to-transparent opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />

            <div className="flex flex-wrap items-center gap-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-galaxy-cyan/20 to-galaxy-violet/20 text-galaxy-cyan">
                <PaperIcon width={18} height={18} />
              </span>
              {r.status && (
                <span
                  className={`rounded-full border px-3 py-1 font-mono text-xs ${
                    statusStyle[r.status] || 'text-mist/70 border-line/20 bg-ink/5'
                  }`}
                >
                  {r.status}
                </span>
              )}
              {r.year && (
                <span className="font-mono text-xs text-mist/50">{r.year}</span>
              )}
            </div>

            <h3 className="mt-4 font-display text-xl font-semibold leading-snug text-ink">
              {r.title}
            </h3>

            <div className="mt-2">
              <Authors authors={r.authors} />
            </div>

            {r.venue && (
              <p className="mt-1 text-sm italic text-mist/60">{r.venue}</p>
            )}

            {r.abstract && (
              <p className="mt-4 text-sm leading-relaxed text-mist/70">
                {r.abstract}
              </p>
            )}

            <div className="mt-5 flex flex-wrap items-center gap-2">
              {r.tags?.map((t) => (
                <span
                  key={t}
                  className="rounded-md border border-line/10 bg-ink/[0.03] px-2.5 py-1 font-mono text-xs text-mist/70"
                >
                  {t}
                </span>
              ))}

              {r.url && (
                <a
                  href={r.url}
                  target="_blank"
                  rel="noreferrer"
                  className="ml-auto inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-galaxy-violet to-galaxy-cyan px-4 py-1.5 text-xs font-semibold text-white shadow-glow transition-transform hover:scale-105"
                >
                  Read paper
                  <ArrowUpRight width={14} height={14} />
                </a>
              )}
            </div>
          </motion.article>
        ))}
      </div>

      {profile.orcid && (
        <div className="mt-8 flex justify-center">
          <a
            href={`https://orcid.org/${profile.orcid}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full glass px-4 py-2 text-sm text-mist/80 transition-all hover:text-ink hover:shadow-glow"
          >
            <OrcidIcon width={18} height={18} />
            <span className="font-mono text-xs">{profile.orcid}</span>
          </a>
        </div>
      )}
    </Section>
  )
}
