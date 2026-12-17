import Section from './Section'
import { education } from '../data/content'

// Three records side by side, each hung from its own rule — no icons,
// no cards.
export default function Education() {
  return (
    <Section id="education" title="Education">
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {education.map((edu) => (
          <div key={edu.school} className="border-t border-rule pt-5">
            <p className="meta">{edu.period}</p>

            <h3 className="mt-3 font-display text-[1.1875rem] leading-snug text-ink">
              {edu.degree}
            </h3>

            <p className="mt-1 text-sm leading-snug text-ink-muted">
              {edu.school}
            </p>

            {edu.detail && (
              <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                {edu.detail}
              </p>
            )}
          </div>
        ))}
      </div>
    </Section>
  )
}
