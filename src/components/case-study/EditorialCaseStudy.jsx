import { Fragment, useState, useSyncExternalStore } from 'react'
import CaseStudyTitleText from './CaseStudyTitleText'
import EditorialGallery from './EditorialGallery'
import EditorialMotion from './EditorialMotion'
import EditorialComparison from './EditorialComparison'
import ImpactSection from './ImpactSection'
import { EditorialHighlight, EditorialProse } from './EditorialTypography'
import './EditorialCaseStudy.css'
import faceIcon from '@assets/Icons/Property 1=face_5.svg'
import './SharedEditorial.css'

function EditorialMedia({ asset, wide = false, active = true }) {
  const [failed, setFailed] = useState(false)
  const ratio = asset?.aspectRatio ?? (wide ? '16 / 9' : '1 / 1')
  const CustomMedia = asset?.component

  if (!asset) {
    return <div className="editorial-placeholder" style={{ aspectRatio: ratio }} aria-hidden="true" />
  }

  return (
    <figure data-media-id={asset.id}>
      {asset.type === 'lottie' || asset.type === 'video' ? (
        <EditorialMotion key={active ? 'active' : 'inactive'} asset={asset} active={active} priority={wide} />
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

function renderMedia(asset, active) {
  return <EditorialMedia asset={asset} active={active} />
}

function EditorialSection({ id, heading, caption, body = [], media, galleries, index, chapter, blocks }) {
  const groups = galleries ?? (media?.length ? [{ mode: 'grid', assets: media }] : [])
  return (
    <section className="editorial-section flex flex-col gap-[var(--spacing-element-y)]">
      <div className="editorial-section-header editorial-divider grid gap-[var(--spacing-inner)] pt-[var(--spacing-element-y)] md:grid-cols-3 md:gap-[var(--spacing-element-x)]">
        <h2 className="font-sans text-base font-medium">
          {chapter ? heading : (
            <><span className="tabular-nums">{id ?? String(index).padStart(2, '0')}</span>{' / '}{heading}</>
          )}
        </h2>
        {caption && <p className="editorial-chapter-caption text-sm md:col-span-2 md:text-right">{caption}</p>}
        {!chapter && !!body.length && (
          <div className={caption ? 'editorial-prose md:col-span-3' : 'editorial-prose md:col-span-2'}>
            {body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
        )}
      </div>
      {blocks ? <EditorialNarrative blocks={blocks} label={heading} /> : chapter && <EditorialProse paragraphs={body} />}
      {groups.map(({ mode, assets, cardAspectRatio, introduction, reflection }, group) => (
        <Fragment key={group}>
          {introduction && <EditorialProse paragraphs={introduction} />}
          <EditorialGallery
            mode={mode}
            assets={assets}
            cardAspectRatio={cardAspectRatio}
            renderMedia={renderMedia}
            label={`${heading} artwork ${group + 1}`}
          />
          {reflection && <EditorialProse paragraphs={reflection} />}
        </Fragment>
      ))}
    </section>
  )
}

function EditorialNarrative({ blocks, label }) {
  return (
    <>
      <div className="editorial-narrative">
        {blocks.map((block, index) => {
          const key = block.id ?? index
          if (block.type === 'prose') {
            return <EditorialProse key={key} heading={block.heading} headingLevel={label ? 'h3' : 'h2'} paragraphs={block.paragraphs} />
          }
          if (block.type === 'highlight') {
            return <EditorialHighlight key={key} variant={block.variant} text={block.text} />
          }
          if (block.type === 'gallery') {
            return <EditorialGallery key={key} mode={block.mode} assets={block.assets} renderMedia={renderMedia} label={label} />
          }
          if (block.type === 'comparison') {
            return <EditorialComparison key={key} before={block.assets[0]} after={block.assets[1]} />
          }
          if (block.type === 'questions') {
            return <ul key={key} className="editorial-prose editorial-narrative-prose list-disc pl-5">
              {block.items.map((item) => <li key={item}>{item}</li>)}
            </ul>
          }
          if (block.type === 'metrics') {
            return <ImpactSection key={key} metrics={block.metrics} compact />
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

function ProjectDetails({ metadata }) {
  if (!metadata?.length) return null
  return (
    <dl className="editorial-divider editorial-narrative-metadata" aria-label="Project details">
      {metadata.map(({ label, value }) => (
        <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
      ))}
    </dl>
  )
}

export default function EditorialCaseStudy({ data }) {
  const sharedEditorial = data.editorialStyle === 'product' || data.editorialStyle === 'branding'
  const categoryBesideName = sharedEditorial || data.categoryBesideName

  return (
    <div
      className="flex flex-col gap-[var(--spacing-stack)]"
      data-hide-gallery-scroll-indicators={data.hideGalleryScrollIndicators ? '' : undefined}
      data-rounded-media={data.mediaCornerRadius ? '' : undefined}
      data-editorial-style={data.editorialStyle}
      data-shared-editorial={sharedEditorial ? '' : undefined}
      style={data.mediaCornerRadius ? { '--editorial-media-corner-radius': `${data.mediaCornerRadius}px` } : undefined}
    >
      <header>
        <div className="flex items-baseline justify-between gap-[var(--spacing-tight-x)] pb-[var(--spacing-element-y)]">
          <p className={categoryBesideName
            ? 'max-w-[36ch] text-2xl font-normal leading-tight sm:text-3xl lg:text-4xl'
            : 'max-w-[36ch] text-xl font-normal leading-tight sm:text-2xl'}
          >
            <CaseStudyTitleText title={data.title} impact={data.impact} separateImpact={sharedEditorial} />
          </p>
          {!categoryBesideName && <p className="shrink-0 text-right text-sm">{data.category}</p>}
        </div>
        <div className="editorial-name-row editorial-divider flex items-baseline justify-between gap-[var(--spacing-tight-x)] py-[var(--spacing-element-y)]">
          <h1
            className="text-display text-display-oversized text-primary"
            style={categoryBesideName ? { fontWeight: 400 } : undefined}
          >
            {data.name}
          </h1>
          {sharedEditorial ? (
            <div className="editorial-header-meta">
              <span>{data.category}</span>
              <img src={faceIcon} width="24" height="24" alt="" />
              <span>{data.role}</span>
            </div>
          ) : categoryBesideName && <p className="shrink-0 text-right text-sm">{data.category}</p>}
        </div>
        <div className="editorial-divider pt-[var(--spacing-element-y)]">
          {!sharedEditorial && data.description && (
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
      {data.openingMetrics && <ImpactSection metrics={data.openingMetrics} />}
      {data.narrative ? (
        <EditorialNarrative blocks={data.narrative} />
      ) : (
        data.sections.map((section, index) => <EditorialSection key={section.heading} {...section} index={index} />)
      )}
      <ProjectDetails metadata={data.metadata} />
    </div>
  )
}
