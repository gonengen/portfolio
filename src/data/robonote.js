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
  mediaCornerRadius: 16,
  hideGalleryScrollIndicators: true,
  hero: video('robonote-hero-desktop-motion', 'Robonote dashboard in motion'),
  synopsis: {
    anchor: 'synopsis',
    heading: 'Synopsis',
    caption: 'Overview',
    blocks: [
      editorialHeadline("I helped managers discover more value in a product they already owned, giving them a reason to return and reducing customer churn."),
      prose([
        "I wanted to understand why customers weren't returning to Robonote. Through research with our Customer Success team, I discovered that managers relied on other products to identify problems.",
        "I redesigned Robonote around the way managers discover, investigate, and act on those problems.",
      ]),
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
      editorialHeadline("I led the UX redesign of Robonote, questioning why customers struggled to find value in a powerful product."),
      prose(["Customer engagement was declining. The prevailing assumption was that customers had purchased Robonote and left it on the shelf. I suspected they were trying to use it but struggling to understand how to extract value."]),
      { type: 'gallery', mode: 'wide', caption: "The original experience required managers to know what they were looking for before they could find anything useful.", assets: [
          image("robonote-legacy-dashboard-wide", "Original dashboard"),
          image("robonote-legacy-table-wide", "Original reports table"),
          image("robonote-legacy-filters-wide", "Original report filters"),
          image("robonote-legacy-conversation-wide", "Original conversation detail"),
        ] },
    ]),
    chapter("the-revelation", "Revelation", "Chapter 01", [
      editorialHeadline("When direct access to customers proved difficult, I designed the research and partnered with Customer Success."),
      prose(["Our Customer Success team already had personal relationships with busy managers. I defined the research objectives and formulated three open-ended questions to understand how those managers made decisions."]),
      { type: 'questions', numbered: true, items: [
        "How do managers identify a problem?",
        "How do they determine whether it's significant?",
        "What do they check before taking action?",
      ] },
    ]),
    chapter("the-discovery", "Discovery", "Chapter 02", [
      editorialHeadline("My research revealed that managers relied on other products to discover problems before Robonote became relevant."),
      prose(["Managers looked for anomalies, used comparisons to assess their significance, and relied on evidence to build trust. They identified anomalies in their CRM systems and turned to Robonote when they suspected a connection to customer interactions."]),
      { type: 'gallery', mode: "grid", caption: "Before vs. After. From investigating known problems to discovering new ones.", assets: [
          image("robonote-flow-before-wide", "Original search-driven user flow", "1760 / 2142"),
          image("robonote-flow-after-wide", "Redesigned discovery-driven user flow", "1760 / 2142"),
        ] },
    ]),
    chapter("the-turning-point", "Turning Point", "Chapter 03", [
      editorialHeadline("I chose to deliver more value by changing the product's entry point."),
      prose(["I considered improving the existing investigation tools, but making investigations more efficient wouldn't necessarily give managers more reasons to start one. I proposed a dashboard that could surface meaningful changes using the capabilities we already had."]),
      { type: 'comparison', caption: "Before vs. After. From a table that requires a question to a dashboard that helps discover one.", assets: [
          image("robonote-comparison-slider-before-wide", "Original search-driven reports experience"),
          image("robonote-comparison-slider-after-wide", "Redesigned discovery-driven dashboard"),
        ] },
    ]),
    chapter("the-dilemma", "Dilemma", "Chapter 04", [
      editorialHeadline("To make that value immediately relevant, I chose three role-specific dashboards over a single configurable one."),
      prose(["The research revealed that managers shared the same decision-making needs but looked at the business differently. A configurable dashboard would still require them to define their view before extracting value."]),
      { type: 'gallery', mode: "carousel", caption: "Three management levels, three different starting points.", assets: [
          image("robonote-decision-level-ceo", "CEO decision level", "1 / 1"),
          image("robonote-decision-level-vp", "VP decision level", "1 / 1"),
          image("robonote-decision-level-team-manager", "Team manager decision level", "1 / 1"),
        ] },
    ]),
    chapter("the-anatomy", "Anatomy", "Chapter 05", [
      editorialHeadline("Together with engineering, I designed a shared dashboard structure around the way managers make decisions."),
      { type: 'gallery', mode: "wide", caption: "Different responsibilities, a consistent experience.", assets: [
          video("robonote-ceo-dashboard-wide", "CEO dashboard"),
          video("robonote-vp-dashboard-wide", "VP dashboard"),
          video("robonote-team-lead-dashboard-wide", "Team manager dashboard"),
        ] },
      prose(["Each dashboard helps managers identify a change, understand its significance, and investigate the evidence. The information changes according to their responsibilities, while the underlying structure remains consistent."]),
      { type: 'gallery', mode: "stack", assets: [
          image("robonote-dashboard-structure-wide", "Annotated dashboard structure"),
        ] },
    ]),
    chapter("the-investigation", "Investigation", "Chapter 06", [
      editorialHeadline("Based on the research, I chose to make evidence accessible directly from the moment a manager discovers a problem."),
      prose(["A sales manager noticing an increase in pricing objections can compare performance and examine what customers actually said. That evidence helps distinguish a pricing problem from a misunderstanding of the offer."]),
      { type: 'gallery', mode: "wide", caption: "From a business signal to the conversations behind it.", assets: [
          image("robonote-evidence-dashboard-wide", "Pricing Concern signal in the dashboard"),
          image("robonote-evidence-table-wide", "Relevant reports table rows"),
          image("robonote-evidence-conversation-wide", "Conversation and contextual evidence"),
        ] },
      prose(["I retained the existing investigation tools and made them accessible from the new dashboard."]),
      { type: 'gallery', mode: "stack", assets: [
          video("robonote-evidence-drill-down-motion", "From the Pricing Concern signal to the report and conversation evidence"),
        ] },
    ]),
    chapter("the-plot-twist", "Plot Twist", "Chapter 07", [
      editorialHeadline("Usability testing revealed that I had underestimated the value of familiarity. I brought back the categories I had removed."),
      prose(["In my first iteration, I removed the familiar event categories to establish a clearer starting point. Stakeholder feedback and usability testing revealed that users still relied on them."]),
      { type: 'gallery', mode: "grid", caption: "Before vs. After. I restored the familiar event categories within the new Trending panel.", assets: [
          image("robonote-iteration-before-wide", "First dashboard iteration without the familiar event categories", "1 / 1"),
          image("robonote-iteration-after-wide", "Refined dashboard with trending events restored", "1 / 1"),
        ] },
    ]),
    chapter("epilogue", "A new reason to return", "Epilogue", [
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
