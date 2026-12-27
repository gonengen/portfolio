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
const highlight = (text) => ({ type: 'highlight', size: 'feature', text })
const editorialHeadline = (text) => ({ ...highlight(text), heading: true })
const chapter = (anchor, heading, caption, blocks) => ({ anchor, heading, caption, blocks, chapter: true })

export const robonoteData = {
  layout: 'editorial',
  name: 'Robonote',
  title: "How I reduced churn by 8% by changing the entry point.",
  category: 'Enterprise SaaS',
  editorialStyle: 'product',
  role: 'Product Design Lead',
  outlinedMetrics: true,
  openingMetrics: [
    { value: '−8%', suffix: '', label: 'Churn', detail: 'Over two quarters' },
    { value: '−6%', suffix: '', label: 'Post-demo drop-off', detail: 'Over two quarters' },
  ],
  hideGalleryScrollIndicators: true,
  hero: video('robonote-hero-desktop-motion', 'Robonote dashboard in motion'),
  synopsis: {
    anchor: 'synopsis',
    heading: 'Synopsis',
    caption: 'Overview',
    blocks: [
      editorialHeadline("I gave managers a new reason to return."),
      prose(["Working with Customer Success, I found that managers spotted problems in other products. I redesigned Robonote to help them discover, investigate, and act on those problems."]),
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
    chapter("prologue", "Questioning the assumption", "Prologue", [
      editorialHeadline("I questioned why customers struggled to find value."),
      prose(["Engagement was falling. The team assumed customers had shelved Robonote. I led the redesign to test whether customers were trying to use it and struggling to get value."]),
      { type: 'gallery', mode: 'wide', caption: "Original reports, filters, and conversation detail.", assets: [
          image("robonote-legacy-dashboard-wide", "Original dashboard"),
          image("robonote-legacy-table-wide", "Original reports table"),
          image("robonote-legacy-filters-wide", "Original report filters"),
          image("robonote-legacy-conversation-wide", "Original conversation detail"),
        ] },
    ]),
    chapter("the-revelation", "Revelation", "Chapter 01", [
      editorialHeadline("I brought Customer Success into the research process."),
      prose(["Direct access to busy managers was limited. Customer Success already knew them, so I defined the research goals and wrote three open-ended questions."]),
      { type: 'questions', numbered: true, items: [
        "How do managers identify a problem?",
        "How do they determine whether it's significant?",
        "What do they check before taking action?",
      ] },
    ]),
    chapter("the-discovery", "Discovery", "Chapter 02", [
      editorialHeadline("Managers first spotted problems outside Robonote."),
      prose(["Managers spotted anomalies in their CRM, compared results to judge significance, then looked for evidence in Robonote when they suspected a link to customer interactions."]),
      { type: 'gallery', mode: "grid", caption: "Before vs. After. From investigation to discovery.", assets: [
          image("robonote-flow-before-wide", "Original search-driven user flow", "1760 / 2142"),
          image("robonote-flow-after-wide", "Redesigned discovery-driven user flow", "1760 / 2142"),
        ] },
    ]),
    chapter("the-turning-point", "Turning Point", "Chapter 03", [
      editorialHeadline("I changed the product's entry point."),
      prose(["Better investigation tools could speed up a search. I proposed a dashboard that surfaced meaningful changes using existing capabilities, giving managers a reason to investigate."]),
      { type: 'comparison', caption: "Before vs. After. Search-led reports and a discovery dashboard.", assets: [
          image("robonote-comparison-slider-before-wide", "Original search-driven reports experience"),
          image("robonote-comparison-slider-after-wide", "Redesigned discovery-driven dashboard"),
        ] },
    ]),
    chapter("the-dilemma", "Dilemma", "Chapter 04", [
      editorialHeadline("I chose three role-specific dashboards over one configurable dashboard."),
      prose(["Managers made similar decisions at different levels of the business. A configurable dashboard would have asked them to build their own view before seeing useful information."]),
      { type: 'gallery', mode: "carousel", caption: "Dashboard starting points for three management levels.", assets: [
          image("robonote-decision-level-ceo", "CEO decision level", "1 / 1"),
          image("robonote-decision-level-vp", "VP decision level", "1 / 1"),
          image("robonote-decision-level-team-manager", "Team manager decision level", "1 / 1"),
        ] },
    ]),
    chapter("the-anatomy", "Anatomy", "Chapter 05", [
      editorialHeadline("I designed around how managers make decisions."),
      { type: 'gallery', mode: "wide", caption: "Shared dashboard structure across three roles.", assets: [
          video("robonote-ceo-dashboard-wide", "CEO dashboard"),
          video("robonote-vp-dashboard-wide", "VP dashboard"),
          video("robonote-team-lead-dashboard-wide", "Team manager dashboard"),
        ] },
      prose(["Engineering and I built a shared structure: spot a change, judge its significance, then check the evidence. Each role saw information relevant to its responsibilities."]),
      { type: 'gallery', mode: "stack", assets: [
          image("robonote-dashboard-structure-wide", "Annotated dashboard structure"),
        ] },
    ]),
    chapter("the-investigation", "Investigation", "Chapter 06", [
      editorialHeadline("I connected business signals to their underlying evidence."),
      prose(["A sales manager could compare pricing objections and read customer conversations to distinguish a pricing issue from confusion about the offer."]),
      { type: 'gallery', mode: "wide", caption: "From a pricing signal to customer conversations.", assets: [
          image("robonote-evidence-dashboard-wide", "Pricing Concern signal in the dashboard"),
          image("robonote-evidence-table-wide", "Relevant reports table rows"),
          image("robonote-evidence-conversation-wide", "Conversation and contextual evidence"),
        ] },
      prose(["The dashboard linked directly to the existing investigation tools."]),
      { type: 'gallery', mode: "stack", assets: [
          video("robonote-evidence-drill-down-motion", "From the Pricing Concern signal to the report and conversation evidence"),
        ] },
    ]),
    chapter("the-plot-twist", "Plot Twist", "Chapter 07", [
      editorialHeadline("I underestimated the value of familiarity."),
      prose(["I removed familiar event categories to simplify the first screen. Stakeholder feedback and usability testing showed people still used them, so I restored them in Trending."]),
      { type: 'gallery', mode: "grid", caption: "Before vs. After. Restoring event categories in Trending.", assets: [
          image("robonote-iteration-before-wide", "First dashboard iteration without the familiar event categories", "1 / 1"),
          image("robonote-iteration-after-wide", "Refined dashboard with trending events restored", "1 / 1"),
        ] },
    ]),
    chapter("epilogue", "A new reason to return", "Epilogue", [
      highlight("A new entry point gave managers a reason to return."),
      prose(["After launch, dashboard-first entry rose 22%. Over two quarters, churn fell 8% and post-demo drop-off fell 6%."]),
    ]),
  ],
  metadata: [
    { label: 'Role', value: 'Senior Product Designer / Product Design Lead' },
    { label: 'Duration', value: '3 months' },
    { label: 'Period', value: 'Q1 2026' },
    { label: 'Tools', value: 'Figma, Cursor, Claude Code' },
  ],
}
