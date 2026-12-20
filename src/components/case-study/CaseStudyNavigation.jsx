import { projects } from '../../data/home'
import ProjectSection from '../ProjectSection'

export default function CaseStudyNavigation({ currentId }) {
  return (
    <div data-shared-editorial="">
      <ProjectSection
        id="more-case-studies"
        title="More Case Studies"
        caption="The Anthology"
        items={projects.filter((project) => project.id !== currentId)}
        cta="Case study"
        useHeadline
      />
    </div>
  )
}
