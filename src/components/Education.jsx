import { motion } from 'framer-motion'
import Section from './Section'
import { education } from '../data/content'

function CapIcon(props) {
  return (
    <svg
      width={20}
      height={20}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M22 10 12 5 2 10l10 5 10-5z" />
      <path d="M6 12v5c0 1 2.5 2.5 6 2.5s6-1.5 6-2.5v-5" />
    </svg>
  )
}

export default function Education() {
  return (
    <Section id="education" eyebrow="Where I studied" title="Education">
      <div className="grid gap-6 md:grid-cols-3">
        {education.map((edu, i) => (
          <motion.div
            key={edu.school}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="relative flex flex-col rounded-3xl glass glow-border p-6"
          >
            <div className="mb-4 grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-galaxy-cyan/20 to-galaxy-violet/20 text-galaxy-cyan">
              <CapIcon />
            </div>

            <span className="font-mono text-xs uppercase tracking-wider text-galaxy-pink/80">
              {edu.period}
            </span>
            <h3 className="mt-2 font-display text-lg font-semibold leading-snug text-ink">
              {edu.school}
            </h3>
            <p className="mt-2 flex-1 text-sm text-mist/70">{edu.degree}</p>

            {edu.detail && (
              <span className="mt-4 inline-block w-fit rounded-full border border-line/10 bg-ink/[0.04] px-3 py-1 text-xs text-mist/80">
                {edu.detail}
              </span>
            )}
          </motion.div>
        ))}
      </div>
    </Section>
  )
}
