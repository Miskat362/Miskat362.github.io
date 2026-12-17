import Section from './Section'
import { experience } from '../data/content'

export default function Experience() {
  return (
    <Section id="experience" title="Experience">
      <ol className="border-b border-rule">
        {experience.map((item) => (
          <li
            key={item.title}
            className="grid gap-2 border-t border-rule py-6 md:grid-cols-12 md:gap-8 md:py-7"
          >
            <p className="meta md:col-span-2 md:pt-1.5">{item.period}</p>

            <div className="md:col-span-9">
              <h3 className="text-[1.375rem] font-medium leading-snug text-ink">
                {item.title}
              </h3>
              <p className="mt-1 text-sm text-ink-muted">{item.org}</p>
              <p className="measure mt-3 text-[0.9375rem] leading-relaxed text-ink-secondary">
                {item.description}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}
