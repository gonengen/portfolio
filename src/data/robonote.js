const files = import.meta.glob('../../assets/robonote/final/*', {
  eager: true,
  import: 'default',
  query: '?url',
})

const url = (file) => files[`../../assets/robonote/final/${file}`]
const image = (id, alt, aspectRatio = '8 / 5') => ({
  id, src: url(`${id}.png`), alt, aspectRatio,
})
const video = (id, alt) => ({
  id,
  src: url(`${id}.webm`),
  poster: url(`${id}-poster.webp`),
  type: 'video',
  alt,
  aspectRatio: '8 / 5',
})
const prose = (paragraphs) => ({ type: 'prose', paragraphs })
const highlight = (text) => ({ type: 'highlight', text })
const chapter = (anchor, heading, caption, blocks) => ({ anchor, heading, caption, blocks, chapter: true })

export const robonoteData = {
  layout: 'editorial',
  name: 'Robonote',
  headlineLines: ["How I reduced churn by 8%", "by changing the entry point."],
  category: 'Enterprise SaaS',
  editorialStyle: 'product',
  role: 'Product Design Lead',
  outlinedMetrics: true,
  openingMetrics: [
    { value: '−8%', suffix: '', label: 'Churn', detail: 'Over two quarters' },
    { value: '−6%', suffix: '', label: 'Post-demo drop-off', detail: 'Over two quarters' },
  ],
  mediaCornerRadius: 16,
  hideGalleryScrollIndicators: true,
  hero: video('robonote-hero-desktop-motion', 'Robonote dashboard in motion'),
  synopsis: {
    anchor: 'synopsis',
    heading: 'The Synopsis',
    caption: 'Overview',
    blocks: [
      highlight("The story in under 100 words."),
      prose(["I wanted to understand why customers weren't returning to Robonote. Research revealed that managers needed to identify a problem elsewhere before our product became relevant."]),
      highlight("I redesigned the entry point around discovery, giving managers a reason to return before they had a specific question."),
    ],
  },
  contents: [
    ['Overview', 'synopsis'],
    ['Challenge', 'prologue'],
    ['Discovery', 'the-revelation', 'the-discovery'],
    ['Direction', 'the-turning-point'],
    ['Craft', 'the-dilemma', 'the-anatomy', 'the-investigation'],
    ['Iteration', 'the-plot-twist'],
    ['Impact', 'epilogue'],
  ],
  scrollTriggeredContents: true,
  sections: [
    chapter("prologue", "Prologue", null, [
      prose(["I was working on a powerful conversation analytics product with a growing engagement problem. The assumption was that customers had bought Robonote and left it on the shelf. I suspected something else."]),
      highlight("I suspected customers weren't returning because they struggled to extract value from the product."),
      { type: 'gallery', mode: 'wide', assets: [
          image("robonote-legacy-dashboard-wide", "Original dashboard"),
          image("robonote-legacy-table-wide", "Original reports table"),
          image("robonote-legacy-filters-wide", "Original report filters"),
          image("robonote-legacy-conversation-wide", "Original conversation detail"),
        ] },
    ]),
    chapter("the-revelation", "The Revelation", "Chapter 01", [
      prose(["Reaching busy managers directly proved difficult. Our Customer Success team already had personal relationships with them, so I formulated three open-ended questions for them to ask."]),
      { type: 'questions', numbered: true, items: [
        "How do managers identify a problem?",
        "How do they determine whether it's significant?",
        "What do they check before taking action?",
      ] },
      highlight("I designed the research and partnered with Customer Success to reach managers I couldn't access directly."),
    ]),
    chapter("the-discovery", "The Discovery", "Chapter 02", [
      prose(["Managers looked for anomalies, used comparisons to assess their significance, and relied on evidence to build trust. They identified those anomalies in their CRM systems and turned to Robonote when they suspected a connection to customer interactions."]),
      highlight("I discovered that managers needed to identify a problem elsewhere before Robonote became relevant."),
      { type: 'gallery', mode: "grid", assets: [
          image("robonote-flow-before-wide", "Original search-driven user flow", "1760 / 2142"),
          image("robonote-flow-after-wide", "Redesigned discovery-driven user flow", "1760 / 2142"),
        ] },
    ]),
    chapter("the-turning-point", "The Turning Point", "Chapter 03", [
      prose(["I considered improving the existing investigation tools. But making investigations more efficient wouldn't necessarily give managers more reasons to start one. I discussed a different approach with leadership and engineering, using capabilities we already had."]),
      highlight("I changed the entry point from searching for answers to discovering questions."),
      { type: 'comparison', assets: [
          image("robonote-comparison-slider-before-wide", "Original search-driven reports experience"),
          image("robonote-comparison-slider-after-wide", "Redesigned discovery-driven dashboard"),
        ] },
    ]),
    chapter("the-dilemma", "The Dilemma", "Chapter 04", [
      prose(["The research also revealed that each management level looked at the business differently. A single configurable dashboard would still require managers to define their view before extracting value."]),
      highlight("I chose three role-specific starting points rather than asking managers to configure their own."),
      { type: 'gallery', mode: "carousel", assets: [
          image("robonote-decision-level-ceo", "CEO decision level", "1 / 1"),
          image("robonote-decision-level-vp", "VP decision level", "1 / 1"),
          image("robonote-decision-level-team-manager", "Team manager decision level", "1 / 1"),
        ] },
    ]),
    chapter("the-anatomy", "The Anatomy", "Chapter 05", [
      highlight("I worked with engineering to build all three experiences around a shared structure."),
      { type: 'gallery', mode: "wide", assets: [
          video("robonote-ceo-dashboard-wide", "CEO dashboard"),
          video("robonote-vp-dashboard-wide", "VP dashboard"),
          video("robonote-team-lead-dashboard-wide", "Team manager dashboard"),
        ] },
      prose(["Each dashboard follows the same decision-making principles: identify a change, understand its significance, and investigate the evidence. What changes is the information relevant to each manager's responsibilities."]),
      { type: 'gallery', mode: "stack", assets: [
          image("robonote-dashboard-structure-wide", "Annotated dashboard structure"),
        ] },
    ]),
    chapter("the-investigation", "The Investigation", "Chapter 06", [
      prose(["Consider a sales manager who notices an increase in pricing objections. Comparing performance helps establish whether the change is significant, while the actual conversations reveal what customers are reacting to."]),
      { type: 'gallery', mode: "wide", assets: [
          image("robonote-evidence-dashboard-wide", "Pricing Concern signal in the dashboard"),
          image("robonote-evidence-table-wide", "Relevant reports table rows"),
          image("robonote-evidence-conversation-wide", "Conversation and contextual evidence"),
        ] },
      highlight("I connected the discovery of a problem to the evidence managers needed to act."),
      { type: 'gallery', mode: "stack", assets: [
          video("robonote-evidence-drill-down-motion", "From the Pricing Concern signal to the report and conversation evidence"),
        ] },
    ]),
    chapter("the-plot-twist", "The Plot Twist", "Chapter 07", [
      prose(["In my first iteration, I removed the familiar event categories. Stakeholder feedback and usability testing revealed that users still relied on them."]),
      highlight("Usability testing revealed that I had underestimated the value of familiarity. I brought back the categories I had removed."),
      { type: 'gallery', mode: "grid", caption: "I restored the familiar categories within the new Trending panel.", assets: [
          image("robonote-iteration-before-wide", "First dashboard iteration without the familiar event categories", "1 / 1"),
          image("robonote-iteration-after-wide", "Refined dashboard with trending events restored", "1 / 1"),
        ] },
    ]),
    chapter("epilogue", "Epilogue", null, [
      prose(["After launch, dashboard-first entry increased by 22%. Over two quarters, churn decreased by 8% and post-demo drop-off decreased by 6%."]),
      highlight("By changing when the product became relevant, I gave managers a new reason to return."),
    ]),
  ],
  metadata: [
    { label: 'Role', value: 'Senior Product Designer / Product Design Lead' },
    { label: 'Duration', value: '3 months' },
    { label: 'Period', value: 'Q1 2026' },
    { label: 'Tools', value: 'Figma, Cursor, Claude Code' },
  ],
}
