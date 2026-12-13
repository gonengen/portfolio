import { useState, useSyncExternalStore } from 'react'
import CaseStudyTitleText from './CaseStudyTitleText'
import EditorialGallery from './EditorialGallery'
import EditorialMotion from './EditorialMotion'
import { EditorialHighlight, EditorialProse } from './EditorialTypography'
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
      ) : asset.placeholder ? (
        <div className="editorial-placeholder editorial-placeholder--labeled" style={{ '--editorial-placeholder-ratio': ratio }}>
          <div className="editorial-placeholder-copy">
            <p className="editorial-placeholder-kicker">Image to add</p>
            <p className="editorial-placeholder-title">{asset.placeholder.title}</p>
            <p>{asset.placeholder.purpose}</p>
            <p className="editorial-placeholder-framing">{asset.placeholder.framing}</p>
          </div>
        </div>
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

function renderMedia(asset) {
  return <EditorialMedia asset={asset} />
}

function EditorialSection({ id, heading, caption, body = [], media, galleries, index, chapter }) {
  const groups = galleries ?? (media?.length ? [{ mode: 'grid', assets: media }] : [])
  return (
    <section className="flex flex-col gap-[var(--spacing-element-y)]">
      <div className="editorial-divider grid gap-[var(--spacing-inner)] pt-[var(--spacing-element-y)] md:grid-cols-3 md:gap-[var(--spacing-element-x)]">
        <h2 className="font-sans text-base font-medium">
          {chapter ? heading : (
            <><span className="tabular-nums">{id ?? String(index).padStart(2, '0')}</span>{' / '}{heading}</>
          )}
        </h2>
        {caption && <p className="text-sm md:col-span-2 md:text-right">{caption}</p>}
        {!chapter && !!body.length && (
          <div className={caption ? 'editorial-prose md:col-span-3' : 'editorial-prose md:col-span-2'}>
            {body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
        )}
      </div>
      {chapter && <EditorialProse paragraphs={body} />}
      {groups.map(({ mode, assets, cardAspectRatio }, group) => (
        <EditorialGallery
          key={group}
          mode={mode}
          assets={assets}
          cardAspectRatio={cardAspectRatio}
          renderMedia={renderMedia}
          label={`${heading} artwork ${group + 1}`}
        />
      ))}
    </section>
  )
}

function EditorialNarrative({ blocks }) {
  return (
    <>
      <div className="editorial-narrative">
        {blocks.map((block) => {
          if (block.type === 'prose') {
            return <EditorialProse key={block.id} heading={block.heading} paragraphs={block.paragraphs} />
          }
          if (block.type === 'highlight') {
            return <EditorialHighlight key={block.id} variant={block.variant} text={block.text} />
          }
          if (block.type !== 'media') return null

          return (
            <div
              key={block.id}
              className={`editorial-narrative-media editorial-narrative-media--${block.width ?? 'full'}`}
              role={block.label ? 'group' : undefined}
              aria-label={block.label}
            >
              {block.assets.map((asset) => <EditorialMedia key={asset.id} asset={asset} />)}
            </div>
          )
        })}
      </div>
    </>
  )
}

const compactHeroQuery = '(max-width: 47.999rem)'

function subscribeToCompactHero(callback) {
  const query = matchMedia(compactHeroQuery)
  query.addEventListener('change', callback)
  return () => query.removeEventListener('change', callback)
}

function isCompactHero() {
  return matchMedia(compactHeroQuery).matches
}

function ResponsiveHero({ desktop, mobile }) {
  const compact = useSyncExternalStore(subscribeToCompactHero, isCompactHero, () => false)
  const asset = compact ? mobile : desktop
  return <EditorialMedia key={asset.id} asset={asset} wide />
}

export default function EditorialCaseStudy({ data }) {
  const mediaCornerStyle = data.mediaCornerRadius == null
    ? undefined
    : { '--editorial-media-corner-radius': `${data.mediaCornerRadius}px` }
  return (
    <div
      className="flex flex-col gap-[var(--spacing-stack)]"
      data-rounded-media={mediaCornerStyle ? '' : undefined}
      data-hide-gallery-scroll-indicators={data.hideGalleryScrollIndicators ? '' : undefined}
      style={mediaCornerStyle}
    >
      <header>
        <div className="flex items-baseline justify-between gap-[var(--spacing-tight-x)] pb-[var(--spacing-element-y)]">
          <p className={data.categoryBesideName
            ? 'max-w-[36ch] text-2xl font-normal leading-tight sm:text-3xl lg:text-4xl'
            : 'max-w-[36ch] text-xl font-normal leading-tight sm:text-2xl'}
          >
            <CaseStudyTitleText title={data.title} impact={data.impact} />
          </p>
          {!data.categoryBesideName && <p className="shrink-0 text-right text-sm">{data.category}</p>}
        </div>
        <div className="editorial-divider flex items-baseline justify-between gap-[var(--spacing-tight-x)] py-[var(--spacing-element-y)]">
          <h1
            className="text-display text-display-oversized text-primary"
            style={data.categoryBesideName ? { fontWeight: 400 } : undefined}
          >
            {data.name}
          </h1>
          {data.categoryBesideName && <p className="shrink-0 text-right text-sm">{data.category}</p>}
        </div>
        <div className="editorial-divider pt-[var(--spacing-element-y)]">
          {data.description && (
            <div className="flex flex-wrap items-baseline justify-between gap-[var(--spacing-tight-x)] pb-[var(--spacing-element-y)]">
              <p className="max-w-[60ch] text-lg">{data.description}</p>
              <p className="text-sm">{data.role}</p>
            </div>
          )}
          {data.mobileHero
            ? <ResponsiveHero desktop={data.hero} mobile={data.mobileHero} />
            : <EditorialMedia asset={data.hero} wide />}
        </div>
      </header>
      {data.narrative ? (
        <EditorialNarrative blocks={data.narrative} />
      ) : (
        data.sections.map((section, index) => <EditorialSection key={section.heading} {...section} index={index} />)
      )}
      {!!data.metadata?.length && (
        <dl className="editorial-divider editorial-narrative-metadata" aria-label="Project details">
          {data.metadata.map(({ label, value }) => (
            <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
          ))}
        </dl>
      )}
    </div>
  )
}
