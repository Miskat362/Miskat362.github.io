import { motion } from 'framer-motion'
import Section from './Section'
import { experience } from '../data/content'

export default function Experience() {
  return (
    <Section id="journey" eyebrow="The path so far" title="My Journey">
      <div className="relative mx-auto max-w-3xl">
        {/* vertical line */}
        <div className="absolute left-4 top-2 h-full w-px bg-gradient-to-b from-galaxy-cyan via-galaxy-violet to-transparent md:left-1/2" />

        <div className="space-y-10">
          {experience.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, delay: i * 0.1 }}
              className={`relative pl-12 md:w-1/2 md:pl-0 ${
                i % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:ml-auto md:pl-12'
              }`}
            >
              {/* node */}
              <span
                className={`absolute top-1.5 grid h-8 w-8 place-items-center rounded-full glass shadow-glow left-0 ${
                  i % 2 === 0 ? 'md:-right-4 md:left-auto' : 'md:-left-4'
                }`}
              >
                <span className="h-2.5 w-2.5 rounded-full bg-gradient-to-br from-galaxy-cyan to-galaxy-violet" />
              </span>

              <div className="rounded-3xl glass glow-border p-6">
                <span className="inline-block rounded-full bg-galaxy-violet/20 px-3 py-1 font-mono text-xs uppercase tracking-wider text-galaxy-cyan">
                  {item.period}
                </span>
                <h3 className="mt-3 font-display text-lg font-semibold text-ink">{item.title}</h3>
                <p className="mt-1 text-sm text-galaxy-pink/80">{item.org}</p>
                <p className="mt-3 text-sm leading-relaxed text-mist/65">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  )
}
