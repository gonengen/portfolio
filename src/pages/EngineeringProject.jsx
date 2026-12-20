import { Navigate, useParams } from 'react-router-dom'
import PageShell from '../components/PageShell'
import designSystemHero from '@assets/gonen/design-system-hero.webp'
import EditorialSectionHeading from '../components/EditorialSectionHeading'
import EditorialGallery from '../components/case-study/EditorialGallery'
import { EditorialProjectHeader, EditorialSectionHeader } from '../components/case-study/EditorialHeader'
import EditorialMedia from '../components/case-study/EditorialMedia'
import { EditorialProse } from '../components/case-study/EditorialTypography'
import ImpactSection from '../components/case-study/ImpactSection'
import { engineeringProjects } from '../data/engineeringProjects'
import '../components/case-study/SharedEditorial.css'
import './EngineeringProject.css'

function renderMedia(asset) {
  return <EditorialMedia asset={asset} />
}

function CommunityMetrics({ metrics }) {
  if (!metrics?.length) return null

  return (
    <section className="editorial-section flex flex-col" aria-labelledby="community-heading">
      <EditorialSectionHeader headingId="community-heading" heading="Community" caption="Impact" />
      <ImpactSection metrics={metrics.map((metric) => ({ ...metric, suffix: '' }))} />
    </section>
  )
}

export default function EngineeringProject() {
  const { id } = useParams()
  const project = engineeringProjects.find(({ to }) => to === `/projects/${id}`)
  if (!project) return <Navigate to="/" replace />

  const githubLabel = 'Get the Repo ↗'
  const githubClass = 'type-caption ml-auto text-right max-sm:max-w-[28%]'

  return (
    <PageShell>
      <article
        className="flex min-w-0 flex-col"
        data-shared-editorial=""
        data-rounded-media=""
        style={{ '--editorial-media-corner-radius': 'var(--radius-lg)' }}
      >
        <header>
          <EditorialProjectHeader
            headline={project.headline}
            name={project.name}
            nameAside={project.repository ? (
              <a
                className={`${githubClass} hover:underline`}
                href={project.repository}
                target="_blank"
                rel="noopener noreferrer"
              >
                {githubLabel}
              </a>
            ) : (
              <span className={githubClass} aria-disabled="true">
                {githubLabel}
                <span className="block text-secondary">Coming soon</span>
              </span>
            )}
          />
          <div className="editorial-divider pt-[var(--spacing-element-y)]">
            {project.id === 'design-system' && (
              <img
                className="mb-[var(--spacing-element-y)] block h-auto w-full rounded-[var(--radius-lg)]"
                src={designSystemHero}
                alt="g{one}n design system artwork"
                width={3584}
                height={2240}
                fetchPriority="high"
              />
            )}
            <EditorialGallery
              mode="carousel"
              assets={project.gallery}
              label={`${project.name} project gallery`}
              renderMedia={renderMedia}
            />
          </div>
        </header>
        {project.chapters ? project.chapters.map(({ id, title, caption, paragraphs }) => (
          <section key={id} className="editorial-section flex flex-col" aria-labelledby={id}>
            <EditorialSectionHeading id={id} title={title} caption={caption} />
            <div className="editorial-narrative-prose mx-auto">
              <EditorialProse paragraphs={paragraphs} />
            </div>
          </section>
        )) : (
          <section className="editorial-section flex flex-col" aria-labelledby="process-heading">
            <EditorialSectionHeader headingId="process-heading" heading="Behind the scenes" caption="The Process" />
            <div className="editorial-narrative-prose mx-auto">
              <p className="type-caption mb-[var(--spacing-tight-x)]">Draft copy</p>
              <EditorialProse paragraphs={project.paragraphs} />
            </div>
          </section>
        )}
        <CommunityMetrics metrics={project.communityMetrics} />
      </article>
    </PageShell>
  )
}
