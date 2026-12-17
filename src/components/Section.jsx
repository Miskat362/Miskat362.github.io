// Section primitive: hairline, serif title, generous air.
// No eyebrow, no numbered kicker, no reveal animation of its own.
export default function Section({ id, title, children, className = '' }) {
  return (
    <section
      id={id}
      className={`relative mx-auto w-full max-w-[1120px] px-5 py-14 sm:px-8 md:py-20 lg:py-24 ${className}`}
    >
      {title && (
        <div className="border-t border-rule pt-6 md:pt-8">
          <h2
            tabIndex={-1}
            className="section-heading text-[clamp(1.875rem,3.2vw,2.75rem)] text-ink focus:outline-none"
          >
            {title}
          </h2>
        </div>
      )}
      <div className={title ? 'mt-10 md:mt-14' : ''}>{children}</div>
    </section>
  )
}
