import { motion } from 'framer-motion'
import Section from './Section'
import { profile, socials } from '../data/content'
import { SocialIcon, ArrowUpRight } from './Icons'

export default function Contact() {
  return (
    <Section id="contact" eyebrow="Say hello" title="Let's Build Something">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative mx-auto max-w-3xl overflow-hidden rounded-[2rem] glass glow-border p-10 text-center md:p-14"
      >
        <div className="pointer-events-none absolute -left-20 -top-20 h-60 w-60 rounded-full bg-galaxy-violet/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 -right-20 h-60 w-60 rounded-full bg-galaxy-cyan/20 blur-3xl" />

        <p className="relative text-lg text-mist/75">
          Whether it's a research collaboration, an ML project, or just a good conversation about AI — my inbox is always open.
        </p>

        <a
          href={`mailto:${profile.email}`}
          className="relative mt-8 inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-galaxy-violet to-galaxy-cyan px-8 py-4 font-display text-lg font-semibold text-white shadow-glow transition-transform hover:scale-105"
        >
          {profile.email}
          <ArrowUpRight width={20} height={20} />
        </a>

        <div className="relative mt-10 flex items-center justify-center gap-3">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.url}
              target="_blank"
              rel="noreferrer"
              aria-label={s.label}
              title={`${s.label} · ${s.handle}`}
              className="grid h-12 w-12 place-items-center rounded-xl glass text-mist/70 transition-all hover:scale-110 hover:text-galaxy-cyan hover:shadow-glow-cyan"
            >
              <SocialIcon name={s.icon} />
            </a>
          ))}
        </div>
      </motion.div>
    </Section>
  )
}
