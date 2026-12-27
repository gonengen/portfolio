import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { pickInteractionColor } from '../data/interactionPalette'
import { EditorialProjectName } from './case-study/EditorialHeader'
import EditorialSectionHeading from './EditorialSectionHeading'
import Icon from './Icon'
import outwardArrow from '@assets/Icons/Property 1=call_made.svg'
import './ProjectSection.css'

function ProjectRow({ project, cta, nextColor, useHeadline, compact }) {
  return (
    <li id={project.id} className="v4-project editorial-divider">
      <Link
        className="v4-project-row"
        to={project.to}
        aria-label={`${project.name} — ${project.description}`}
        onPointerEnter={(event) => {
          if (event.pointerType === 'touch') return
          nextColor(event.currentTarget)
          event.currentTarget.setAttribute('data-project-hover', '')
        }}
        onPointerLeave={(event) => event.currentTarget.removeAttribute('data-project-hover')}
        onPointerCancel={(event) => event.currentTarget.removeAttribute('data-project-hover')}
        onFocus={(event) => {
          if (event.currentTarget.matches(':focus-visible')) nextColor(event.currentTarget)
        }}
      >
        {useHeadline ? (
          <span className="editorial-project-name type-h1 text-primary">{project.name}</span>
        ) : compact ? (
          <span className="editorial-project-name type-display-small text-primary">{project.name}</span>
        ) : (
          <EditorialProjectName as="span">{project.name}</EditorialProjectName>
        )}
        <Icon src={outwardArrow} className="v4-project-mobile-arrow size-[1em]" />
        <span className="v4-project-copy type-caption" aria-hidden="true">
          <span className="v4-project-description">{project.description}</span>
          <span className="v4-project-cta">{cta} ↗</span>
        </span>
      </Link>
    </li>
  )
}

export default function ProjectSection({ id, title, caption, items, cta, className = '', sharedPreviousColor, useHeadline = false, compact = false }) {
  const localPreviousColor = useRef(null)
  const previousColor = sharedPreviousColor ?? localPreviousColor

  function nextColor(row) {
    const color = pickInteractionColor(previousColor.current)
    row.style.setProperty('--project-interaction', `var(--palette-${color})`)
    previousColor.current = color
  }

  return (
    <section id={id} className={`editorial-section flex flex-col ${className}`.trim()} aria-labelledby={`${id}-title`}>
      <EditorialSectionHeading id={`${id}-title`} title={title} caption={caption} />
      <ul className={compact ? 'v4-projects v4-projects-compact' : 'v4-projects'} role="list">
        {items.map((project) => <ProjectRow key={project.id} project={project} cta={cta} nextColor={nextColor} useHeadline={useHeadline} compact={compact} />)}
      </ul>
    </section>
  )
}
