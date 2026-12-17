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
const chapter = (id, heading, blocks) => ({
  id, heading, blocks, chapter: true,
  caption: id === '01' ? 'Prologue' : id === '07' ? 'Epilogue' : `Chapter 0${Number(id) - 1}`,
})

export const robonoteData = {
  layout: 'editorial',
  name: 'Robonote',
  ...caseStudyTitles.robonote,
  category: 'Enterprise SaaS',
  editorialStyle: 'product',
  role: 'Product Design Lead',
  openingMetrics: [
    { value: '+22%', suffix: '', label: 'Dashboard-First Entry' },
    { value: '−8%', suffix: '', label: 'Churn' },
    { value: '−6%', suffix: '', label: 'Post-Demo Drop-Off' },
  ],
  mediaCornerRadius: 16,
  hideGalleryScrollIndicators: true,
  hero: video('robonote-hero-desktop-motion', 'Robonote dashboard in motion'),
  sections: [
    chapter("01", "Where the work started", [
      prose([
        "Robonote analyzes business conversations so teams can see what keeps coming up with customers. A sales manager might use it to investigate pricing objections. Another team might be looking for compliance issues or changes in customer sentiment.",
        "Most investigations began in the reports table. Managers could filter results and open individual conversations once they knew what to look for. I wanted to learn how they arrived at that first question.",
      ]),
      { type: 'gallery', mode: "wide", assets: [
          image("robonote-legacy-dashboard-wide", "Original dashboard"),
          image("robonote-legacy-table-wide", "Original reports table"),
          image("robonote-legacy-filters-wide", "Original report filters"),
          image("robonote-legacy-conversation-wide", "Original conversation detail"),
        ] },
      prose([
        "After onboarding, customers arrived in a workspace full of events, tables and filters. Engagement fell sharply at that point. I worked with Customer Success to look at the product data and talk to customers about how they decided what needed their attention.",
        "I also brought the problem to the CEO, CTO and VP of R&D. The conversations helped me understand what customers were trying to do and what we could change using the platform we already had.",
      ]),
    ]),
    chapter("02", "What managers needed to know", [
      prose([
        "I asked managers how they spotted a problem and what they checked before acting. A number only meant something alongside past performance, another team’s results or a business target.",
        "A CEO wanted a view across the business. A VP needed to compare departments, and a manager needed something to discuss with an agent. Each person also needed a way to reach the conversations behind the numbers.",
      ]),
    ]),
    chapter("03", "Changing the first screen", [
      prose([
        "I proposed making the dashboard the first screen after onboarding. The reports table would still be there when someone had a specific question, but the dashboard could help people who came in simply wanting to see how things were going.",
      ]),
      { type: 'gallery', mode: "grid", assets: [
          image("robonote-flow-before-wide", "Original search-driven user flow", "1440 / 2482"),
          image("robonote-flow-after-wide", "Redesigned discovery-driven user flow", "1440 / 2482"),
        ] },
      prose([
        "In the old flow, users defined a search before they could see which conversations mattered. In the new flow, someone could start with a trend or event on the dashboard and then open the relevant reports and conversations.",
        "The comparison shows what changed at that point of entry. The first view asked people to narrow down the data. The second gave them something concrete to follow up on.",
      ]),
      { type: 'comparison', assets: [
          image("robonote-comparison-slider-before-wide", "Original search-driven reports experience"),
          image("robonote-comparison-slider-after-wide", "Redesigned discovery-driven dashboard"),
        ] },
      prose([
        "That decision raised a practical question. If the dashboard was going to be the first screen, what should it show someone whose responsibilities were different from those of the person sitting next to them?",
      ]),
    ]),
    chapter("04", "Three views of the same business", [
      prose([
        "I considered a single dashboard with role filters. It would have been flexible, but users would still have had to choose the right view before they could get started. I designed three starting points around the decisions people were already responsible for.",
      ]),
      { type: 'gallery', mode: "trio", assets: [
          image("robonote-decision-level-ceo", "CEO decision level", "9 / 11"),
          image("robonote-decision-level-vp", "VP decision level", "9 / 11"),
          image("robonote-decision-level-team-manager", "Team manager decision level", "9 / 11"),
        ] },
      prose([
        "The CEO view surfaced business health and risks. VPs could compare departments and targets. Team managers could see daily performance and find examples of agent behavior to discuss in a one-on-one.",
      ]),
      { type: 'gallery', mode: "wide", assets: [
          video("robonote-ceo-dashboard-wide", "CEO dashboard"),
          video("robonote-vp-dashboard-wide", "VP dashboard"),
          video("robonote-team-lead-dashboard-wide", "Team manager dashboard"),
        ] },
      prose([
        "I worked with the VP of R&D to give performance, trends and events a consistent place across the three views. We varied whose performance people saw, what they compared it with and how deep they could go.",
      ]),
      { type: 'gallery', mode: "stack", assets: [
          image("robonote-dashboard-structure-wide", "Annotated dashboard structure"),
        ] },
      prose([
        "The shared structure made it possible to give each role a different starting point while keeping the reports and conversations available to everyone who needed to look closer.",
      ]),
    ]),
    chapter("05", "Following a pricing concern", [
      prose([
        "A sales manager who sees more pricing objections needs to know whether they’re concentrated among a few agents and what customers are actually saying. A count alone can’t answer either question.",
      ]),
      { type: 'gallery', mode: "wide", assets: [
          image("robonote-evidence-dashboard-wide", "Pricing Concern signal in the dashboard"),
          image("robonote-evidence-table-wide", "Relevant reports table rows"),
          image("robonote-evidence-conversation-wide", "Conversation and contextual evidence"),
        ] },
      prose([
        "From the Pricing Concern signal, the manager can open the relevant report rows and compare conversations. Opening one of those conversations gives them the context behind the event.",
        "That detail matters when choosing a response. A customer questioning the price itself points to a different conversation with the team than a customer who misunderstood what the offer included.",
      ]),
      { type: 'gallery', mode: "stack", assets: [
          video("robonote-evidence-drill-down-motion", "From the Pricing Concern signal to the report and conversation evidence"),
        ] },
      prose([
        "The reports and conversation views already did much of this work. I focused on making them reachable from the moment someone noticed a change, with less manual searching in between.",
      ]),
    ]),
    chapter("06", "What I brought back", [
      prose([
        "In the first version of the dashboard, I took out the familiar event categories. Stakeholders questioned how much of the established workflow we were asking customers to leave behind.",
        "In usability testing, people found the new dashboard easier to understand, but they still looked for the events they recognized. Those categories helped them get their bearings and check what the dashboard was telling them.",
      ]),
      { type: 'gallery', mode: "grid", assets: [
          image("robonote-iteration-before-wide", "First dashboard iteration without the familiar event categories", "9 / 14"),
          image("robonote-iteration-after-wide", "Refined dashboard with trending events restored", "9 / 14"),
        ] },
      prose([
        "I brought the categories back in a Trending panel alongside the new measures. Existing customers could still use a familiar entry point to investigate a change while getting the overview the redesigned dashboard was meant to provide.",
      ]),
    ]),
    chapter("07", "What changed after launch", [
      prose([
        "After launch, dashboard-first entry increased by 22%. Churn fell by 8%, and post-demo drop-off fell by 6%. Those figures describe what we saw after the redesign. They don't tell us how much any one design decision contributed.",
        "I still think about how quickly I removed the old categories. The new dashboard gave people a clearer place to begin. Bringing back the categories gave them a way to check what they were seeing against something they already understood.",
      ]),
    ]),
  ],
  metadata: [
    { label: 'Role', value: 'Senior Product Designer / Product Design Lead' },
    { label: 'Duration', value: '3 months' },
    { label: 'Period', value: 'Q1 2026' },
    { label: 'Tools', value: 'Figma, Cursor, Claude Code' },
  ],
}
