import { Navigate, useParams } from 'react-router-dom'
import PageShell from '../components/PageShell'
import EditorialGallery from '../components/case-study/EditorialGallery'
import { EditorialProjectHeader, EditorialSectionHeader } from '../components/case-study/EditorialHeader'
import EditorialMedia from '../components/case-study/EditorialMedia'
import { EditorialProse } from '../components/case-study/EditorialTypography'
import ImpactSection from '../components/case-study/ImpactSection'
import { engineeringProjects } from '../data/engineeringProjects'
import '../components/case-study/SharedEditorial.css'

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
            headline={project.description}
            headlineAs="h1"
            name={project.name}
            nameAs="p"
            nameAside={project.repository && (
              <a className="type-caption ml-auto text-right hover:underline max-sm:max-w-[28%]" href={project.repository}>
                Open in GitHub ↗
              </a>
            )}
          />
          <div className="editorial-divider pt-[var(--spacing-element-y)]">
            <EditorialGallery
              mode="carousel"
              assets={project.gallery}
              label={`${project.name} project gallery`}
              renderMedia={renderMedia}
            />
          </div>
        </header>
        <section className="editorial-section flex flex-col" aria-labelledby="process-heading">
          <EditorialSectionHeader headingId="process-heading" heading="Behind the scenes" caption="The Process" />
          <EditorialProse paragraphs={project.paragraphs} />
        </section>
        <CommunityMetrics metrics={project.communityMetrics} />
      </article>
    </PageShell>
  )
}
