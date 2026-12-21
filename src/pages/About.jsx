import PerspectivePortrait from '../components/perspective-portrait/PerspectivePortrait'
import PageShell from '../components/PageShell'

import './About.css'

const insights = [
  {
    id: 'music',
    lead: 'Making music taught me that the smallest details often have the biggest emotional impact.',
    emphasis: 'That obsession with nuance shapes the way I design.',
  },
  {
    id: 'basketball',
    lead: 'Playing basketball taught me that great decisions happen before the ball arrives.',
    emphasis:
      'The mix of instinct, strategy, and teamwork naturally found its way into my design work.',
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
      <PerspectivePortrait insights={insights} />
    </PageShell>
  )
}
