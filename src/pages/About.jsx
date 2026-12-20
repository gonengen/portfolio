import PerspectivePortrait from '../components/perspective-portrait/PerspectivePortrait'
import PageShell from '../components/PageShell'
import Button from '../components/Button'
import Icon from '../components/Icon'
import DisciplineTile from '../components/DisciplineTile'
import resumePdf from '@assets/cv/Gonen-Maatuk-Senior-AI-Productt-Designer_2026.pdf'
import resumeIcon from '@assets/Icons/Property 1=mark_email_read.svg'
import downloadIcon from '@assets/Icons/Property 1=download.svg'
import linkedinIcon from '@assets/Icons/Property 1=linkedin.svg'
import callMadeIcon from '@assets/Icons/Property 1=call_made.svg'

import './About.css'

const insights = [
  {
    id: 'basketball',
    lead: 'Playing basketball taught me that great decisions happen before the ball arrives.',
    emphasis:
      'The mix of instinct, strategy, and teamwork naturally found its way into my design work.',
  },
  {
    id: 'music',
    lead: 'Making music taught me that the smallest details often have the biggest emotional impact.',
    emphasis: 'That obsession with nuance shapes the way I design.',
  },
  {
    id: 'mentoring',
    lead: 'Helping other designers through mentoring has become one of the most rewarding parts of my career.',
    emphasis: 'Great feedback starts with better questions.',
  },
  {
    id: 'writing',
    lead: 'Writing on Medium helps me explore ideas beyond design.',
    emphasis: "I usually understand a topic best after I've tried explaining it to someone else.",
  },
]

export default function About() {
  return (
    <PageShell className="about-page">
      <PerspectivePortrait />

      <section className="flex flex-col gap-[var(--spacing-section)]">
        <ul className="about-facts" role="list" aria-label="Personal facts">
          {insights.map(({ id, lead, emphasis }) => (
            <DisciplineTile key={id}>
              <p className="type-body">
                <span className="about-fact-lead">{lead}</span>{' '}
                <em className="type-body-quote">{emphasis}</em>
              </p>
            </DisciplineTile>
          ))}
        </ul>

        <section className="mx-auto flex w-full max-w-[640px] flex-col gap-[var(--spacing-element-x)] sm:flex-row">
          <Button
            variant="split"
            href={resumePdf}
            external
            leftIcon={<Icon src={resumeIcon} />}
            rightIcon={<Icon src={downloadIcon} tone="secondary" />}
            className="flex-1"
          >
            Download resume
          </Button>
          <Button
            variant="split"
            href="https://www.linkedin.com/in/gonen-maatuk-5b2ab8380/"
            external
            leftIcon={<Icon src={linkedinIcon} />}
            rightIcon={<Icon src={callMadeIcon} tone="secondary" />}
            className="flex-1"
          >
            Let&apos;s chat
          </Button>
        </section>
      </section>
    </PageShell>
  )
}
