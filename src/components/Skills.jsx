import { Fragment } from 'react'
import Section from './Section'
import { skills } from '../data/content'

// Ruled glossary: term on the left, running list on the right — the same
// ledger rhythm as About and Experience, no chips, no cards.
export default function Skills() {
  return (
    <Section id="skills" title="Skills & Tools">
      <dl className="border-b border-rule">
        {skills.map((group) => (
          <div
            key={group.category}
            className="grid gap-2 border-t border-rule py-6 md:grid-cols-12 md:gap-8 md:py-7"
          >
            <dt className="font-display text-lg leading-snug text-ink md:col-span-4 md:pt-0.5 md:text-xl">
              {group.category}
            </dt>

            <dd className="text-[0.9375rem] leading-relaxed text-ink-secondary md:col-span-8 md:pt-1">
              {group.items.map((skill, i) => (
                <Fragment key={skill}>
                  <span className="whitespace-nowrap transition-colors hover:text-ink">
                    {skill}
                  </span>
                  {i < group.items.length - 1 && ', '}
                </Fragment>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}
