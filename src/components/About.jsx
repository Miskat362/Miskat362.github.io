import { motion } from 'framer-motion'
import Section from './Section'
import { about, profile } from '../data/content'
import { SparkleIcon } from './Icons'

export default function About() {
  return (
    <Section id="about" eyebrow="Who I am" title="About Me">
      <div className="grid items-center gap-12 md:grid-cols-5">
        {/* Portrait / avatar orb */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="md:col-span-2"
        >
          <div className="relative mx-auto aspect-square w-64 md:w-80">
            {/* glowing halo */}
            <div className="absolute inset-0 animate-pulse-slow rounded-full bg-gradient-to-br from-galaxy-violet via-galaxy-indigo to-galaxy-cyan blur-2xl opacity-40" />

            {/* portrait */}
            <div className="absolute inset-3 overflow-hidden rounded-full glass glow-border shadow-glow">
              <img
                src="/profile.jpg"
                alt={profile.name}
                className="h-full w-full rounded-full object-cover object-center"
              />
              {/* subtle gradient rim so it blends into the galaxy */}
              <div className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-inset ring-white/15" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/40 to-transparent" />
            </div>

            {/* name plate */}
            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full glass px-4 py-1.5 text-center shadow-glow">
              <p className="font-display text-sm font-bold text-ink">{profile.name}</p>
              <p className="text-xs text-galaxy-cyan/90">{profile.location}</p>
            </div>

            {/* orbiting dot */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-0"
            >
              <span className="absolute left-1/2 top-0 h-3 w-3 -translate-x-1/2 rounded-full bg-galaxy-pink shadow-glow" />
            </motion.div>
          </div>
        </motion.div>

        {/* Copy */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="md:col-span-3"
        >
          <div className="mb-6 inline-flex items-center gap-2 text-galaxy-cyan">
            <SparkleIcon width={18} height={18} />
            <span className="font-mono text-sm">Turning data into intelligence</span>
          </div>
          <div className="space-y-4">
            {about.paragraphs.map((p, i) => (
              <p key={i} className="text-lg leading-relaxed text-mist/75">
                {p}
              </p>
            ))}
          </div>

          <div className="mt-8 grid grid-cols-3 gap-4">
            {about.highlights.map((h) => (
              <div key={h.label} className="rounded-2xl glass glow-border p-4 text-center">
                <p className="font-display text-xl font-bold text-gradient md:text-2xl">{h.value}</p>
                <p className="mt-1 text-xs text-mist/60">{h.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </Section>
  )
}
