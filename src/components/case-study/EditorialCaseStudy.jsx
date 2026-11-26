import './EditorialCaseStudy.css'

function EditorialMedia({ asset, wide = false }) {
  const ratio = wide ? 'aspect-video' : 'aspect-square'

  if (!asset) {
    return <div className={`editorial-placeholder ${ratio}`} aria-hidden="true" />
  }

  return (
    <figure>
      {asset.type === 'video' ? (
        <video
          className={`block w-full bg-container object-contain ${ratio}`}
          src={asset.src}
          poster={asset.poster}
          aria-label={asset.alt}
          controls
          playsInline
          preload="metadata"
        >
          {asset.tracks?.map((track) => <track key={track.src} {...track} />)}
        </video>
      ) : (
        <img className={`block w-full bg-container object-contain ${ratio}`} src={asset.src} alt={asset.alt} loading={wide ? 'eager' : 'lazy'} />
      )}
      {asset.caption && <figcaption className="mt-2 text-sm text-primary">{asset.caption}</figcaption>}
    </figure>
  )
}

function EditorialSection({ heading, body, media, index }) {
  return (
    <section className="flex flex-col gap-[var(--spacing-element-y)]">
      <div className="editorial-divider grid gap-[var(--spacing-inner)] pt-[var(--spacing-element-y)] md:grid-cols-3 md:gap-[var(--spacing-element-x)]">
        <h2 className="font-sans text-base font-medium">
          <span className="tabular-nums">{String(index).padStart(2, '0')}</span>
          {' | '}{heading}
        </h2>
        <div className="editorial-prose md:col-span-2">
          {body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
      </div>
      {media?.length > 0 && (
        <div className="grid gap-[var(--spacing-tight-x)] sm:grid-cols-2">
          {media.map((asset, slot) => <EditorialMedia key={slot} asset={asset} />)}
        </div>
      )}
    </section>
  )
}

export default function EditorialCaseStudy({ data }) {
  return (
    <div className="flex flex-col gap-[var(--spacing-stack)]">
      <header>
        <div className="flex items-baseline justify-between gap-[var(--spacing-tight-x)] pb-[var(--spacing-element-y)]">
          <p className="max-w-[36ch] text-xl font-normal leading-tight sm:text-2xl">{data.title}</p>
          <p className="shrink-0 text-right text-sm">{data.category}</p>
        </div>
        <h1 className="editorial-divider text-display text-display-oversized py-[var(--spacing-element-y)] text-primary">
          {data.name}
        </h1>
        <div className="editorial-divider pt-[var(--spacing-element-y)]">
          <EditorialMedia asset={data.hero} wide />
        </div>
      </header>
      {data.sections.map((section, index) => <EditorialSection key={section.heading} {...section} index={index} />)}
    </div>
  )
}
