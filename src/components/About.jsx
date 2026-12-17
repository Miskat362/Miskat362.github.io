import Section from './Section'
import { about, highlights } from '../data/content'

export default function About() {
  const [lede, ...rest] = about.paragraphs

  return (
    <Section id="about" title="About Me">
      <div className="grid gap-10 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-7">
          <p className="measure text-[1.25rem] leading-relaxed text-ink">{lede}</p>

          <div className="measure mt-6 space-y-5">
            {rest.map((p) => (
              <p key={p.slice(0, 24)} className="text-ink-secondary">
                {p}
              </p>
            ))}
          </div>
        </div>

        <aside className="md:col-span-4 md:col-start-9">
          <dl className="border-t border-rule">
            {highlights.map((h) => (
              <div
                key={h.label}
                className="flex items-baseline justify-between gap-6 border-b border-rule py-3.5"
              >
                <dt className="text-sm leading-snug text-ink-muted">{h.label}</dt>
                <dd className="shrink-0 font-mono text-sm tabular-nums text-ink">
                  {h.value}
                </dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
    </Section>
  )
}
