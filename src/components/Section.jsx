import { motion } from 'framer-motion'

// Reusable animated section wrapper with a scroll-reveal.
export default function Section({ id, eyebrow, title, children, className = '' }) {
  return (
    <section id={id} className={`relative mx-auto w-full max-w-6xl px-6 py-24 md:py-32 ${className}`}>
      {(eyebrow || title) && (
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="mb-14 text-center"
        >
          {eyebrow && (
            <p className="mb-3 font-mono text-sm uppercase tracking-[0.3em] text-galaxy-cyan/80">
              {eyebrow}
            </p>
          )}
          {title && <h2 className="section-heading text-ink">{title}</h2>}
          <div className="mx-auto mt-6 h-px w-24 bg-gradient-to-r from-transparent via-galaxy-pink to-transparent" />
        </motion.div>
      )}
      {children}
    </section>
  )
}
