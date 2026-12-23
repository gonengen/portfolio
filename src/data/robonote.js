import { caseStudyTitles } from './caseStudyTitles'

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
  ...caseStudyTitles.robonote,
  category: 'Enterprise SaaS',
  editorialStyle: 'product',
  role: 'Product Design Lead',
  openingMetrics: [
    { value: '−8%', suffix: '', label: 'Churn', detail: 'Over two quarters' },
    { value: '−6%', suffix: '', label: 'Post-Demo Drop-Off', detail: 'Over two quarters' },
  ],
  mediaCornerRadius: 16,
  hideGalleryScrollIndicators: true,
  hero: video('robonote-hero-desktop-motion', 'Robonote dashboard in motion'),
  synopsis: {
    anchor: 'synopsis',
    heading: 'The Synopsis',
    caption: 'Overview',
    items: [
      ["What I did", "I redesigned Robonote's starting point to help managers discover problems before they had to search for them."],
      ["Why I did it", "Customers struggled to extract value and weren't returning often enough. Through research I designed with our Customer Success team, I identified a gap between how managers made decisions and how the product presented information."],
      ["Impact", "Dashboard-first entry increased by 22%. Over two quarters, churn decreased by 8% and post-demo drop-off decreased by 6%."],
    ],
  },
  contents: [
    ['Overview', 'synopsis'],
    ['Problem', 'prologue'],
    ['Research', 'the-revelation'],
    ['Strategy', 'the-turning-point'],
    ['Design', 'the-dilemma'],
    ['Validation', 'the-plot-twist'],
    ['Results', 'epilogue'],
  ],
  sections: [
    chapter("prologue", "Prologue", null, [
      prose([
        "We had a powerful product. Robonote analyzed business conversations, helping managers understand what was happening in their teams' interactions with customers.",
        "But customers purchased the product, completed onboarding, and weren't returning often enough.",
        "The prevailing assumption was that customers had bought the product and left it on the shelf. I thought that anyone investing in its purchase and implementation probably had a real problem they were trying to solve.",
      ]),
      highlight("My hypothesis was that customers were trying to use the product but struggling to extract value from it."),
      prose([
        "Reaching busy managers for direct user research proved difficult. Our Customer Success team, however, already had personal relationships with them.",
        "I defined the research objectives and formulated the questions, working with Customer Success to reach customers through those existing relationships.",
      ]),
      { type: 'scroll-stack', rotations: [0, 2, -2, 1], assets: [
          { ...image("robonote-legacy-dashboard-wide", "Original dashboard"), caption: "The original dashboard was one way into a workspace organized around events." },
          { ...image("robonote-legacy-table-wide", "Original reports table"), caption: "The reports table was where most investigations began." },
          { ...image("robonote-legacy-filters-wide", "Original report filters"), caption: "Filters narrowed the results once managers knew what to look for." },
          { ...image("robonote-legacy-conversation-wide", "Original conversation detail"), caption: "Opening a report row revealed the underlying conversation." },
        ] },
    ]),
    chapter("the-revelation", "The Revelation", "Chapter 01", [
      prose([
        "I designed the research around three open-ended questions:",
      ]),
      { type: 'questions', items: [
        'How do managers identify a problem?',
        'How do they determine whether it is significant?',
        'What do they check before taking action?',
      ] },
      prose([
        "I wanted to understand whether managers could extract enough value from Robonote to make it worth returning to.",
        "The responses revealed three recurring needs:",
      ]),
      { type: 'definitions', items: [
        ['Discovery', 'Identifying anomalies.'],
        ['Context', 'Understanding their significance through comparison.'],
        ['Trust', 'Accessing the underlying evidence.'],
      ] },
      prose([
        "But what surprised me was where the process began.",
        "Managers identified anomalies in their CRM systems. When they suspected a connection to customer interactions, Robonote became relevant as an investigation tool.",
      ]),
      highlight("I realized that the reason to enter our product often originated in another product."),
      prose([
        "Robonote was already analyzing conversations continuously. We had information that could help managers discover problems, but they needed to know what to look for before accessing it.",
      ]),
    ]),
    chapter("the-turning-point", "The Turning Point", "Chapter 02", [
      prose([
        "I considered improving the existing investigation experience through better tables, filters, and access to information.",
        "But making investigations more efficient wouldn't necessarily give managers more reasons to initiate them.",
      ]),
      highlight("I decided to help managers discover the question before asking them to search for an answer."),
      prose([
        "I proposed making the dashboard the primary entry point, bringing anomalies, comparisons, and access to evidence into the beginning of the experience.",
        "Working with leadership and engineering, I explored how to achieve this using the platform's existing capabilities.",
        "The reports and conversation views remained valuable. I chose to preserve them and change where they appeared in the experience.",
      ]),
      { type: 'gallery', mode: "grid", assets: [
          image("robonote-flow-before-wide", "Original search-driven user flow", "1760 / 2142"),
          image("robonote-flow-after-wide", "Redesigned discovery-driven user flow", "1760 / 2142"),
        ] },
      { type: 'comparison', caption: 'From defining a search to discovering a meaningful signal.', assets: [
          image("robonote-comparison-slider-before-wide", "Original search-driven reports experience"),
          image("robonote-comparison-slider-after-wide", "Redesigned discovery-driven dashboard"),
        ] },
    ]),
    chapter("the-dilemma", "The Dilemma", "Chapter 03", [
      prose([
        "The research also revealed that managers shared the same decision-making needs, but looked at the business from different perspectives.",
        "I considered a single dashboard with role filters. It offered flexibility, but required managers to configure their view before extracting value.",
      ]),
      highlight("I chose three role-specific starting points built around a shared structure."),
      prose([
        "A CEO could identify business-wide risks, a VP could compare departments, and a team manager could investigate individual performance.",
        "I worked with engineering to maintain consistency across all three experiences.",
      ]),
      { type: 'gallery', mode: "carousel", assets: [
          { ...image("robonote-decision-level-ceo", "CEO decision level", "1 / 1"), caption: "CEO · Spot risks across the business." },
          { ...image("robonote-decision-level-vp", "VP decision level", "1 / 1"), caption: "VP · Compare performance across departments." },
          { ...image("robonote-decision-level-team-manager", "Team manager decision level", "1 / 1"), caption: "Team manager · Find examples to discuss with individual agents." },
        ] },
      { type: 'gallery', mode: "wide", assets: [
          video("robonote-ceo-dashboard-wide", "CEO dashboard"),
          video("robonote-vp-dashboard-wide", "VP dashboard"),
          video("robonote-team-lead-dashboard-wide", "Team manager dashboard"),
        ] },
      { type: 'gallery', mode: "stack", assets: [
          image("robonote-dashboard-structure-wide", "Annotated dashboard structure"),
        ] },
    ]),
    chapter("the-investigation", "The Investigation", "Chapter 04", [
      prose([
        "Consider a sales manager who notices an increase in pricing objections.",
        "I designed the experience to help the manager identify the change, compare it with previous performance, and reach the conversations behind it.",
        "A customer questioning the price and a customer misunderstanding the offer may require very different managerial responses.",
      ]),
      { type: 'gallery', mode: "wide", assets: [
          { ...image("robonote-evidence-dashboard-wide", "Pricing Concern signal in the dashboard"), caption: "Discovery — Identify a meaningful change." },
          { ...image("robonote-evidence-table-wide", "Relevant reports table rows"), caption: "Context — Investigate the pattern and compare results." },
          { ...image("robonote-evidence-conversation-wide", "Conversation and contextual evidence"), caption: "Trust — Examine the evidence behind the signal." },
        ] },
      highlight("I connected the moment of discovery to the evidence managers needed to take action."),
      prose([
        "The investigation tools already existed. My contribution was to connect them to a new starting point.",
      ]),
      { type: 'gallery', mode: "stack", assets: [
          video("robonote-evidence-drill-down-motion", "From the Pricing Concern signal to the report and conversation evidence"),
        ] },
    ]),
    chapter("the-plot-twist", "The Plot Twist", "Chapter 05", [
      prose([
        "In my first iteration, I removed the familiar event categories from the original product.",
        "I was focused on creating a clearer starting point and underestimated the role those categories played in existing workflows.",
        "Stakeholders raised concerns. During usability testing, users understood the new dashboard but still looked for the categories they recognized.",
      ]),
      highlight("I had removed something that helped users find their bearings and interpret the new information."),
      prose([
        "I restored the categories within a Trending panel, preserving the discovery-driven strategy alongside a familiar way to investigate.",
      ]),
      { type: 'gallery', mode: "grid", assets: [
          { ...image("robonote-iteration-before-wide", "First dashboard iteration without the familiar event categories", "1 / 1"), caption: "My initial design removed the familiar event categories." },
          { ...image("robonote-iteration-after-wide", "Refined dashboard with trending events restored", "1 / 1"), caption: "I restored them within a Trending panel following usability testing." },
        ] },
    ]),
    chapter("epilogue", "Epilogue", null, [
      prose([
        "After launch, dashboard-first entry increased by 22%. Over two quarters, churn decreased by 8% and post-demo drop-off decreased by 6%.",
        "These results reflect what we observed after the redesign, rather than the isolated impact of any individual design decision.",
        "The project reinforced the importance of questioning the original definition of a problem and understanding which parts of an existing experience are worth preserving.",
      ]),
      highlight("I began by investigating why managers weren't returning. I ended up changing the moment the product became relevant to them."),
    ]),
  ],
  metadata: [
    { label: 'Role', value: 'Senior Product Designer / Product Design Lead' },
    { label: 'Duration', value: '3 months' },
    { label: 'Period', value: 'Q1 2026' },
    { label: 'Tools', value: 'Figma, Cursor, Claude Code' },
  ],
}
