import PerspectivePortrait from '../components/perspective-portrait/PerspectivePortrait'
import PageShell from '../components/PageShell'

import './About.css'

const insights = [
  {
    id: 'music',
    lead: 'I used to be the lead singer of a band called The Chandler Bings.',
    emphasis: 'These days, I spend more time designing than making music, but I still get ridiculously excited about a good bassline.',
  },
  {
    id: 'basketball',
    lead: 'I love playing basketball.',
    emphasis: "There's something refreshing about spending an hour solving problems without opening Figma.",
  },
  {
    id: 'mentoring',
    lead: "I've spent over 100 hours mentoring designers on ADPList.",
    emphasis: 'My favorite sessions are the ones where I end up learning something myself. Which happens quite often, actually.',
  },
  {
    id: 'writing',
    lead: 'I write on Medium because having an opinion and being able to explain it are two very different things.',
    emphasis: 'Writing is usually how I discover the holes in my own arguments.',
  },
]

export default function About() {
  return (
    <PageShell className="about-page">
      <PerspectivePortrait insights={insights} />
    </PageShell>
  )
}
