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
  contents: [
    ['Overview', 'prologue'],
    ['Discovery', 'the-revelation', 'the-discovery'],
    ['Direction', 'the-turning-point'],
    ['Craft', 'the-dilemma', 'the-anatomy', 'the-investigation'],
    ['Iteration', 'the-plot-twist'],
    ['Impact', 'epilogue'],
  ],
  scrollTriggeredContents: true,
  sections: [
    chapter("prologue", "Overview", "Prologue", [
      editorialHeadline("Robonote helped managers investigate customer conversations. The challenge was giving them a reason to open it in the first place."),
      prose(["Robonote was a powerful analytics product, yet customer engagement was declining. Management assumed customers had purchased the product and left it unused. I suspected they had tried it and struggled to find value. Understanding why became the starting point for the redesign."]),
      { type: 'gallery', mode: 'wide', caption: "Original reports, filters, and conversation detail.", assets: [
          image("robonote-legacy-dashboard-wide", "Original dashboard"),
          image("robonote-legacy-table-wide", "Original reports table"),
          image("robonote-legacy-filters-wide", "Original report filters"),
          image("robonote-legacy-conversation-wide", "Original conversation detail"),
        ] },
    ]),
    chapter("the-revelation", "Revelation", "Chapter 01", [
      editorialHeadline("Getting access to busy managers required a different research approach."),
      prose(["Direct access to customers was limited, so I partnered with Customer Success, whose team already had established relationships with them. I defined the research goals and formulated three open-ended questions to understand how managers identified problems, evaluated their significance, and decided what to do next."]),
      { type: 'questions', numbered: true, items: [
        "How do managers identify a problem?",
        "How do they determine whether it's significant?",
        "What do they check before taking action?",
      ] },
    ]),
    chapter("the-discovery", "Discovery", "Chapter 02", [
      editorialHeadline("Managers relied on other products to discover problems."),
      prose(["Managers typically noticed performance anomalies in their CRM. Robonote became relevant only when they suspected a connection to customer conversations. The product depended on problems being discovered elsewhere. Once they found an anomaly, managers used comparisons to judge its significance and evidence to decide whether to act."]),
      { type: 'gallery', mode: "grid", caption: "Before vs. After. From investigating known problems to discovering new ones.", assets: [
          image("robonote-flow-before-wide", "Original search-driven user flow", "1760 / 2142"),
          image("robonote-flow-after-wide", "Redesigned discovery-driven user flow", "1760 / 2142"),
        ] },
    ]),
    chapter("the-turning-point", "Turning Point", "Chapter 03", [
      editorialHeadline("A new entry point could make Robonote useful every day."),
      prose(["Improving the existing investigation tools would make known problems easier to explore. I chose to introduce dashboards that used existing capabilities to surface business signals and gave managers a reason to initiate an investigation themselves."]),
      { type: 'comparison', caption: "Before vs. After. Search-led reports and a discovery dashboard.", assets: [
          image("robonote-comparison-slider-before-wide", "Original search-driven reports experience"),
          image("robonote-comparison-slider-after-wide", "Redesigned discovery-driven dashboard"),
        ] },
    ]),
    chapter("the-dilemma", "Dilemma", "Chapter 04", [
      editorialHeadline("Three management roles needed three different starting points."),
      prose(["A configurable dashboard offered flexibility but required users to set it up before receiving value. I chose three role-specific dashboards that made relevant information immediately accessible."]),
      { type: 'gallery', mode: "carousel", caption: "Three management roles, three different starting points.", assets: [
          image("robonote-decision-level-ceo", "CEO decision level", "1 / 1"),
          image("robonote-decision-level-vp", "VP decision level", "1 / 1"),
          image("robonote-decision-level-team-manager", "Team manager decision level", "1 / 1"),
        ] },
    ]),
    chapter("the-anatomy", "Anatomy", "Chapter 05", [
      editorialHeadline("The dashboard follows the way managers make decisions."),
      { type: 'gallery', mode: "wide", caption: "Shared dashboard structure across three roles.", assets: [
          video("robonote-ceo-dashboard-wide", "CEO dashboard"),
          video("robonote-vp-dashboard-wide", "VP dashboard"),
          video("robonote-team-lead-dashboard-wide", "Team manager dashboard"),
        ] },
      prose(["Together with engineering, I designed a shared structure that helps managers identify changes, understand their significance, and investigate the evidence. The information adapts to each role while the underlying experience remains consistent."]),
      { type: 'gallery', mode: "stack", assets: [
          image("robonote-dashboard-structure-wide", "Annotated dashboard structure"),
        ] },
    ]),
    chapter("the-investigation", "Investigation", "Chapter 06", [
      editorialHeadline("Every business signal leads directly to the evidence behind it."),
      prose(["A change in pricing objections, for example, could lead managers from a dashboard metric to comparative data and the relevant customer conversations. I retained the existing investigation tools and connected them directly to the new dashboard experience. The conversations helped distinguish a pricing issue from confusion about the offer."]),
      { type: 'gallery', mode: "wide", caption: "From a business signal to the conversations behind it.", assets: [
          image("robonote-evidence-dashboard-wide", "Pricing Concern signal in the dashboard"),
          image("robonote-evidence-table-wide", "Relevant reports table rows"),
          image("robonote-evidence-conversation-wide", "Conversation and contextual evidence"),
        ] },
      { type: 'gallery', mode: "stack", assets: [
          video("robonote-evidence-drill-down-motion", "From the Pricing Concern signal to the report and conversation evidence"),
        ] },
    ]),
    chapter("the-plot-twist", "Plot Twist", "Chapter 07", [
      editorialHeadline("Usability testing revealed the importance of familiar workflows."),
      prose(["I initially removed the familiar event categories to simplify the experience. Stakeholder feedback and usability testing revealed that users still relied on them, so I restored the categories within the new Trending panel."]),
      { type: 'gallery', mode: "grid", caption: "Before vs. After. Restoring familiar event categories in Trending.", assets: [
          image("robonote-iteration-before-wide", "First dashboard iteration without the familiar event categories", "1 / 1"),
          image("robonote-iteration-after-wide", "Refined dashboard with trending events restored", "1 / 1"),
        ] },
    ]),
    chapter("epilogue", "A new reason to return", "Epilogue", [
      highlight("Changing the entry point gave users a new reason to return."),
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
