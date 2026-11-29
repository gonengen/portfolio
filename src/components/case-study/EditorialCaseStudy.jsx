import { useState } from 'react'
import EditorialMotion from './EditorialMotion'
import './EditorialCaseStudy.css'

function EditorialMedia({ asset, wide = false }) {
  const [failed, setFailed] = useState(false)
  const ratio = asset?.aspectRatio ?? (wide ? '16 / 9' : '1 / 1')
  const CustomMedia = asset?.component

  if (!asset) {
    return <div className="editorial-placeholder" style={{ aspectRatio: ratio }} aria-hidden="true" />
  }

  return (
    <figure data-media-id={asset.id}>
      {asset.type === 'lottie' || asset.type === 'video' ? (
        <EditorialMotion asset={asset} />
      ) : CustomMedia ? (
        <div style={{ aspectRatio: ratio }}><CustomMedia asset={asset} /></div>
      ) : asset.src && !failed ? (
        <img
          className="block w-full bg-container object-contain"
          style={{ aspectRatio: ratio }}
          src={asset.src}
          alt={asset.alt}
          loading={wide ? 'eager' : 'lazy'}
          fetchPriority={wide ? 'high' : undefined}
          onError={() => setFailed(true)}
        />
      ) : (
        <div className="editorial-placeholder" style={{ aspectRatio: ratio }} role="img" aria-label={asset.alt} />
      )}
      {asset.caption && <figcaption className="mt-2 text-sm text-primary">{asset.caption}</figcaption>}
    </figure>
  )
}

function EditorialSection({ id, heading, body, media, index }) {
  return (
    <section className="flex flex-col gap-[var(--spacing-element-y)]">
      <div className="editorial-divider grid gap-[var(--spacing-inner)] pt-[var(--spacing-element-y)] md:grid-cols-3 md:gap-[var(--spacing-element-x)]">
        <h2 className="font-sans text-base font-medium">
          <span className="tabular-nums">{id ?? String(index).padStart(2, '0')}</span>
          {' / '}{heading}
        </h2>
        <div className="editorial-prose md:col-span-2">
          {body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
      </div>
      {media?.length > 0 && (
        <div className="grid gap-[var(--spacing-tight-x)] sm:grid-cols-2">
          {media.map((asset, slot) => <EditorialMedia key={asset?.id ?? slot} asset={asset} />)}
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
