import { Fragment, useSyncExternalStore } from 'react'
import CaseStudyTitleText from './CaseStudyTitleText'
import { EditorialProjectHeader, EditorialSectionHeader } from './EditorialHeader'
import EditorialGallery from './EditorialGallery'
import EditorialScrollStack from './EditorialScrollStack'
import EditorialMedia from './EditorialMedia'
import EditorialComparison from './EditorialComparison'
import ImpactSection from './ImpactSection'
import { EditorialHighlight, EditorialProse } from './EditorialTypography'
import './EditorialCaseStudy.css'
import faceIcon from '@assets/Icons/Property 1=face_5.svg'
import './SharedEditorial.css'

function renderMedia(asset, active) {
  return <EditorialMedia asset={asset} active={active} />
}

function EditorialSection({ id, heading, caption, body = [], media, galleries, index, chapter, blocks }) {
  const groups = galleries ?? (media?.length ? [{ mode: 'grid', assets: media }] : [])
  return (
    <section className="editorial-section flex flex-col gap-[var(--spacing-element-y)]">
      <EditorialSectionHeader
        heading={chapter ? heading : (
          <><span className="tabular-nums">{id ?? String(index).padStart(2, '0')}</span>{' / '}{heading}</>
        )}
        caption={caption}
      >
        {!chapter && !!body.length && (
          <div className={caption ? 'editorial-prose md:col-span-3' : 'editorial-prose md:col-span-2'}>
            {body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
        )}
      </EditorialSectionHeader>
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
            return <EditorialHighlight key={key}>{block.text}</EditorialHighlight>
          }
          if (block.type === 'gallery') {
            return <EditorialGallery key={key} mode={block.mode} assets={block.assets} cardAspectRatio={block.cardAspectRatio} renderMedia={renderMedia} label={label} />
          }
          if (block.type === 'scroll-stack') {
            return <EditorialScrollStack key={key} assets={block.assets} rotations={block.rotations} />
          }
          if (block.type === 'comparison') {
            return <EditorialComparison key={key} before={block.assets[0]} after={block.assets[1]} />
          }
          if (block.type === 'questions') {
            return <ul key={key} className="editorial-prose editorial-narrative-prose type-body list-disc pl-5">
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
    <dl className="editorial-divider editorial-narrative-metadata type-caption" aria-label="Project details">
      {metadata.map(({ label, value }) => (
        <div key={label}><dt className="font-medium">{label}</dt><dd>{value}</dd></div>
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
        <EditorialProjectHeader
          headline={<CaseStudyTitleText title={data.title} impact={data.impact} separateImpact={sharedEditorial} />}
          name={data.name}
          headlineAside={!categoryBesideName && <p className="shrink-0 text-right type-caption">{data.category}</p>}
          nameAside={sharedEditorial ? (
            <div className="editorial-header-meta type-caption">
              <span>{data.category}</span>
              <img src={faceIcon} width="24" height="24" alt="" />
              <span>{data.role}</span>
            </div>
          ) : categoryBesideName && <p className="shrink-0 text-right type-caption">{data.category}</p>}
        />
        <div className="editorial-divider pt-[var(--spacing-element-y)]">
          {!sharedEditorial && data.description && (
            <div className="flex flex-wrap items-baseline justify-between gap-[var(--spacing-tight-x)] pb-[var(--spacing-element-y)]">
              <p className="max-w-[60ch] type-caption">{data.description}</p>
              <p className="type-caption">{data.role}</p>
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
