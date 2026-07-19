import { motion } from 'framer-motion'
import Section from './Section'
import { skills } from '../data/content'

export default function Skills() {
  return (
    <Section id="skills" eyebrow="What I work with" title="Skills & Tools">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((group, gi) => (
          <motion.div
            key={group.category}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: gi * 0.08 }}
            className="rounded-3xl glass glow-border p-6"
          >
            <h3 className="mb-4 font-display text-lg font-semibold text-ink">
              {group.category}
            </h3>
            <div className="flex flex-wrap gap-2">
              {group.items.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-line/10 bg-ink/[0.04] px-3 py-1.5 text-sm text-mist/80 transition-all hover:border-galaxy-cyan/50 hover:bg-galaxy-cyan/10 hover:text-ink"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  )
}
