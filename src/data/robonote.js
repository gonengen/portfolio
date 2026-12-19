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
const chapter = (heading, caption, blocks) => ({ heading, caption, blocks, chapter: true })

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
  sections: [
    chapter("A powerful product with a difficult beginning", "Prologue", [
      prose([
        "Robonote analyzes business conversations so teams can see what keeps coming up with customers. A sales manager might use it to investigate pricing objections. Another team might be looking for compliance issues or changes in customer sentiment.",
        "Most investigations began in the reports table. Managers could filter results and open individual conversations once they knew what to look for. I wanted to learn how they arrived at that first question.",
      ]),
      { type: 'scroll-stack', rotations: [0, 2, -2, 1], assets: [
          image("robonote-legacy-dashboard-wide", "Original dashboard"),
          image("robonote-legacy-table-wide", "Original reports table"),
          image("robonote-legacy-filters-wide", "Original report filters"),
          image("robonote-legacy-conversation-wide", "Original conversation detail"),
        ] },
      prose([
        "After onboarding, customers arrived in a workspace full of events, tables, and filters. Engagement fell sharply at that point. I worked with Customer Success to look at the product data and talk to customers about how they decided what needed their attention.",
        "I also brought the problem to the CEO, CTO, and VP of R&D. The conversations helped me understand what customers were trying to do and what we could change using the platform we already had.",
      ]),
    ]),
    chapter("What managers needed to know", "The Revelation", [
      prose([
        "I asked managers how they spotted a problem, how they determined whether it was significant, and what they checked before acting.",
      ]),
      highlight("A number only meant something alongside past performance, another team's results, or a business target."),
      prose([
        "A CEO wanted a view across the business. A VP needed to compare departments, and a manager needed something to discuss with an agent.",
        "Despite their different responsibilities, each person also needed a way to reach the conversations behind the numbers. Understanding what had happened was only part of their work. They also needed enough context to decide what to do about it.",
      ]),
    ]),
    chapter("From search to discovery", "The Turning Point", [
      prose([
        "I proposed changing the entry point into Robonote, making the dashboard the starting point for exploration. The reports table would remain available for users who already had a specific question. For everyone else, the dashboard would provide a way to discover what needed their attention.",
      ]),
      { type: 'gallery', mode: "grid", assets: [
          image("robonote-flow-before-wide", "Original search-driven user flow", "1760 / 2142"),
          image("robonote-flow-after-wide", "Redesigned discovery-driven user flow", "1760 / 2142"),
        ] },
      highlight("Instead of asking users to define a search, we gave them a starting point for discovery."),
      prose([
        "In the redesigned flow, someone could start with a trend or event on the dashboard and then open the relevant reports and conversations.",
        "Changing the entry point meant reconsidering the order in which people encountered information. Previously, they had to narrow down the data before discovering something meaningful. Now, they could begin with an observation and investigate it further.",
      ]),
      { type: 'comparison', assets: [
          image("robonote-comparison-slider-before-wide", "Original search-driven reports experience"),
          image("robonote-comparison-slider-after-wide", "Redesigned discovery-driven dashboard"),
        ] },
      prose([
        "That decision raised a practical question. If the dashboard was going to become the starting point for discovery, what should it show someone whose responsibilities were different from those of the person sitting next to them?",
      ]),
    ]),
    chapter("Three views of the same business", "The Dilemma", [
      prose([
        "I considered a single dashboard with role filters. It would have been flexible, and we could have offered different perspectives within the same interface. But users would still have had to choose the right view before they could get started.",
      ]),
      highlight("I chose to design three starting points around the decisions people were already responsible for, rather than asking them to configure a dashboard before making those decisions."),
      { type: 'gallery', mode: "carousel", assets: [
          image("robonote-decision-level-ceo", "CEO decision level", "1 / 1"),
          image("robonote-decision-level-vp", "VP decision level", "1 / 1"),
          image("robonote-decision-level-team-manager", "Team manager decision level", "1 / 1"),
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
        "Designing three starting points also meant finding a way to keep them consistent. I worked with the VP of R&D to give performance, trends, and events a familiar place across all three views.",
        "We varied whose performance people saw, what they compared it with, and how deep they could go.",
      ]),
      { type: 'gallery', mode: "stack", assets: [
          image("robonote-dashboard-structure-wide", "Annotated dashboard structure"),
        ] },
      prose([
        "The shared structure made it possible to give each role a different starting point while keeping the reports and conversations available to everyone who needed to look closer.",
      ]),
    ]),
    chapter("Following a pricing concern", "The Investigation", [
      prose([
        "A sales manager who sees more pricing objections needs to know whether they're concentrated among a few agents, whether they're becoming more common across the team, and what customers are actually saying. A count alone can't answer those questions.",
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
      highlight("The reports and conversation views already did much of this work. My contribution was to connect them to the moment someone noticed a change, with less manual searching in between."),
    ]),
    chapter("What I brought back", "The Plot Twist", [
      prose([
        "In the first version of the dashboard, I took out the familiar event categories. I was focused on establishing a clearer starting point and had underestimated the role those categories played in the existing workflow.",
        "Stakeholders questioned how much of that workflow we were asking customers to leave behind.",
      ]),
      prose([
        "In usability testing, people found the new dashboard easier to understand, but they still looked for the events they recognized.",
      ]),
      highlight("The categories I had removed were helping existing customers get their bearings and check what the new dashboard was telling them."),
      { type: 'gallery', mode: "grid", assets: [
          image("robonote-iteration-before-wide", "First dashboard iteration without the familiar event categories", "1 / 1"),
          image("robonote-iteration-after-wide", "Refined dashboard with trending events restored", "1 / 1"),
        ] },
      prose([
        "I brought the categories back in a Trending panel alongside the new measures. Existing customers could still use a familiar entry point to investigate a change while getting the overview the redesigned dashboard was meant to provide.",
        "The revised design retained the discovery-driven approach without asking customers to abandon a useful part of their established workflow.",
      ]),
    ]),
    chapter("What changed after launch", "Epilogue", [
      prose([
        "After launch, dashboard-first entry increased by 22%. Churn fell by 8%, and post-demo drop-off fell by 6%.",
        "Those figures describe what we saw after the redesign. They don't tell us how much any one design decision contributed.",
      ]),
      prose([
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
