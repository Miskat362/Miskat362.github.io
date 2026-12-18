// One certificate plate: scan in a hairline frame, then the record.
// The title carries a stretched target, so the whole card opens the lightbox.
// Descriptions live in the lightbox; the plates keep only the label lines.
// `headingLevel` lets the archive grid use h2 under its h1 while the home
// section keeps h3 under its section h2.
export default function CertificateCard({
  cert,
  onOpen,
  showDescription = false,
  headingLevel = 3,
}) {
  const Heading = `h${headingLevel}`

  return (
    <figure className="group relative">
      <div className="overflow-hidden border border-rule bg-paper-raised transition-colors duration-150 group-hover:border-ink/30">
        <img
          src={cert.image}
          alt={`Certificate: ${cert.title}${cert.issuer ? ` — ${cert.issuer}` : ''}`}
          loading="lazy"
          className={`aspect-[4/3] w-full object-center ${
            cert.imageFit === 'contain'
              ? 'bg-white object-contain'
              : 'object-cover'
          }`}
        />
      </div>

      <figcaption className="mt-4">
        <Heading className="font-display text-[1.0625rem] font-medium leading-snug text-ink">
          <button
            type="button"
            onClick={(event) => onOpen(event)}
            className="text-left after:absolute after:inset-0 hover:underline hover:decoration-accent hover:decoration-1 hover:underline-offset-4 focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-accent"
          >
            {cert.title}
          </button>
        </Heading>

        <p className="mt-1.5 text-sm leading-snug text-ink-muted">{cert.issuer}</p>

        <p className="meta mt-1.5">
          {cert.category}
          {cert.date && ` · ${cert.date}`}
        </p>

        {showDescription && cert.description && (
          <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
            {cert.description}
          </p>
        )}
      </figcaption>
    </figure>
  )
}
