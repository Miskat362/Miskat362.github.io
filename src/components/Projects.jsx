import { motion } from 'framer-motion'
import Section from './Section'
import Slideshow from './Slideshow'
import { projects } from '../data/content'
import { ArrowUpRight, GitHubIcon } from './Icons'

const accentMap = {
  cyan: 'from-galaxy-cyan/20 to-transparent',
  violet: 'from-galaxy-violet/20 to-transparent',
  pink: 'from-galaxy-pink/20 to-transparent',
}
const dotMap = {
  cyan: 'bg-galaxy-cyan',
  violet: 'bg-galaxy-violet',
  pink: 'bg-galaxy-pink',
}

export default function Projects() {
  return (
    <Section id="projects" eyebrow="Selected work" title="Projects">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, i) => (
          <motion.a
            key={p.title}
            href={p.url}
            target="_blank"
            rel="noreferrer"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
            whileHover={{ y: -6 }}
            className="group relative flex flex-col overflow-hidden rounded-3xl glass glow-border p-6"
          >
            <div
              className={`pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-gradient-to-br ${accentMap[p.accent]} opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100`}
            />

            {p.images?.length > 0 && (
              <div className="mb-5">
                <Slideshow images={p.images} alt={p.title} />
              </div>
            )}

            <div className="mb-4 flex items-center justify-between">
              <span className={`h-2.5 w-2.5 rounded-full ${dotMap[p.accent]} shadow-glow`} />
              <ArrowUpRight
                width={18}
                height={18}
                className="text-mist/40 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-galaxy-cyan"
              />
            </div>

            <h3 className="font-display text-xl font-semibold text-ink transition-colors group-hover:text-galaxy-cyan">
              {p.title}
            </h3>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-mist/65">
              {p.description}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {p.tags.map((t) => (
                <span
                  key={t}
                  className="rounded-md border border-line/10 bg-ink/[0.03] px-2.5 py-1 font-mono text-xs text-mist/70"
                >
                  {t}
                </span>
              ))}
            </div>
          </motion.a>
        ))}
      </div>

      <div className="mt-12 text-center">
        <a
          href="https://github.com/Miskat362"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-full glass px-6 py-3 font-semibold text-ink transition-all hover:bg-ink/10 hover:shadow-glow"
        >
          <GitHubIcon width={18} height={18} />
          See all repositories
          <ArrowUpRight width={16} height={16} />
        </a>
      </div>
    </Section>
  )
}
