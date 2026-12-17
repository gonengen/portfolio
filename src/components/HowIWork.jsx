const workSteps = [
  {
    caption: '01 / DISCOVERY',
    sentence: 'I use user research and product insights to understand where people struggle and why.',
  },
  {
    caption: '02 / DESIGN',
    sentence: 'I explore ideas through UX flows, visual design, and interactive prototypes.',
  },
  {
    caption: '03 / BUILD & ITERATE',
    sentence: "I work with developers or build with AI and code to test ideas and improve what doesn't work.",
  },
  {
    caption: '04 / DELIVERY',
    sentence: 'I work through the final details with the team, refining interactions and preparing the experience for launch.',
  },
]

export default function HowIWork() {
  return (
    <section className="v4-section v4-how-i-work" aria-labelledby="how-i-work-title">
      <h2 id="how-i-work-title">How I Work</h2>
      <ol className="v4-work-steps" role="list">
        {workSteps.map(({ caption, sentence }) => (
          <li key={caption}>
            <p className="v4-work-step-caption">{caption}</p>
            <p>{sentence}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
