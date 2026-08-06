import { motion } from 'framer-motion'
import { profile, socials } from '../data/content'
import { SocialIcon, ArrowUpRight } from './Icons'

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
}
const item = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
}

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center justify-center px-6 pt-24"
    >
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="mx-auto max-w-4xl text-center"
      >
        <motion.div variants={item} className="mb-6 flex justify-center">
          <span className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-sm text-mist/80">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-galaxy-cyan opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-galaxy-cyan" />
            </span>
            {profile.status}
          </span>
        </motion.div>

        <motion.p variants={item} className="mb-4 font-mono text-sm uppercase tracking-[0.4em] text-galaxy-cyan/90">
          Hi, I'm {profile.name}
        </motion.p>

        <motion.h1
          variants={item}
          className="font-display text-5xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-6xl md:text-7xl"
        >
          <span className="text-gradient animate-gradient-shift">{profile.role}</span>
        </motion.h1>

        <motion.p
          variants={item}
          className="mx-auto mt-8 max-w-2xl text-balance text-lg text-mist/70 md:text-xl"
        >
          {profile.tagline}
        </motion.p>

        <motion.div variants={item} className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <a
            href="#projects"
            className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-galaxy-violet to-galaxy-cyan px-7 py-3.5 font-semibold text-white shadow-glow transition-transform hover:scale-105"
          >
            View my work
            <ArrowUpRight className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" width={18} height={18} />
          </a>
          {profile.resumeUrl && (
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full glass px-7 py-3.5 font-semibold text-ink transition-colors hover:bg-ink/10"
            >
              Download Resume
            </a>
          )}
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full glass px-7 py-3.5 font-semibold text-ink transition-colors hover:bg-ink/10"
          >
            Get in touch
          </a>
        </motion.div>

        <motion.div variants={item} className="mt-12 flex items-center justify-center gap-3">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.url}
              target="_blank"
              rel="noreferrer"
              aria-label={s.label}
              title={`${s.label} · ${s.handle}`}
              className="grid h-11 w-11 place-items-center rounded-xl glass text-mist/70 transition-all hover:scale-110 hover:text-galaxy-cyan hover:shadow-glow-cyan"
            >
              <SocialIcon name={s.icon} />
            </a>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="flex h-10 w-6 items-start justify-center rounded-full border-2 border-ink/20 p-1.5">
          <motion.span
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.6, repeat: Infinity }}
            className="h-1.5 w-1.5 rounded-full bg-galaxy-cyan"
          />
        </div>
      </motion.div>
    </section>
  )
}
