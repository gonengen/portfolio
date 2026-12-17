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
const prose = (paragraphs, heading) => ({ type: 'prose', paragraphs, heading })
const highlight = (text) => ({ type: 'highlight', text })
const chapter = (id, heading, blocks) => ({
  id, heading, blocks, chapter: true, caption: `Chapter ${id}`,
})

export const robonoteData = {
  layout: 'editorial',
  name: 'Robonote',
  ...caseStudyTitles.robonote,
  category: 'Enterprise SaaS',
  categoryBesideName: true,
  description: 'Turning complex conversation data into confident business decisions.',
  role: 'Product Design Lead',
  mediaCornerRadius: 16,
  hideGalleryScrollIndicators: true,
  hero: video('robonote-hero-desktop-motion', 'Robonote dashboard in motion'),
  sections: [
    chapter("01", "Powerful technology, limited adoption", [
      prose([
        "Robonote analyzes business conversations and turns them into structured data. It helps organizations understand what happens across thousands of customer interactions, from sales objections and pricing concerns to compliance issues and customer sentiment.",
        "The technology was powerful. The experience, however, assumed that users already knew what they were looking for.",
        "Managers could explore detailed reports, apply filters, compare conversations and investigate individual events. But finding something worth investigating often required a significant amount of manual work.",
        "The dashboard provided a broad overview, while the reports table was where much of the investigation happened.",
      ]),
      highlight("The product was good at answering questions. But users had to know which questions to ask."),
      { type: 'gallery', mode: "wide", assets: [
          image("robonote-legacy-dashboard-wide", "Original dashboard"),
          image("robonote-legacy-table-wide", "Original reports table"),
          image("robonote-legacy-filters-wide", "Original report filters"),
          image("robonote-legacy-conversation-wide", "Original conversation detail"),
        ] },
      prose([
        "The challenge wasn't a lack of data or analytical capabilities. It was the amount of effort required to turn that information into something actionable.",
        "Working with the CEO, Customer Success, the CTO and the VP of R&D, I began exploring how the product could better support the decisions managers needed to make.",
        "Rather than simply improving the existing screens, I wanted to reconsider where the experience began and how users moved from information to action.",
      ]),
    ]),
    chapter("02", "Three questions, four discoveries", [
      prose([
        "I approached the research through three practical questions:",
      ]),
      { type: 'questions', items: [
        "How do managers know when something requires their attention?",
        "How do they compare information to determine whether an issue is meaningful?",
        "What evidence do they need before they feel confident enough to act?",
      ] },
      prose([
        "The conversations with stakeholders and Customer Success helped shape four important observations.",
      ]),
      prose([
        "The product provided extensive analytical capabilities, but managers often needed to define a question before they could begin exploring the data.",
      ], "Users needed a starting point"),
      prose([
        "A number on its own wasn't necessarily useful. Managers needed to understand how it compared with previous performance, other teams or relevant business goals.",
      ], "Information needed context"),
      prose([
        "A CEO, a department manager and a team leader might all use the same underlying data, but they were responsible for very different decisions.",
      ], "Different roles needed different perspectives"),
      prose([
        "Identifying a potential issue was only the beginning. Managers needed to understand the conversations behind the numbers before deciding what to do.",
        "Together, these observations suggested a different direction for the product.",
        "Instead of expecting managers to discover important information through manual investigation, the experience could help them recognize what deserved their attention.",
      ], "Confidence required evidence"),
    ]),
    chapter("03", "From search to discovery", [
      prose([
        "The original experience was largely search-driven. Users entered the reports table, defined what they wanted to investigate, applied filters and gradually narrowed down the information.",
        "That approach was useful when someone already had a specific question. It was less helpful when the goal was simply to understand what was happening across the organization.",
        "I wanted to introduce a discovery-driven experience, where meaningful information could become the starting point of an investigation.",
      ]),
      { type: 'gallery', mode: "grid", assets: [
          image("robonote-flow-before-wide", "Original search-driven user flow", "1440 / 2482"),
          image("robonote-flow-after-wide", "Redesigned discovery-driven user flow", "1440 / 2482"),
        ] },
      prose([
        "The dashboard became the primary entry point for discovering relevant signals, understanding performance and identifying potential issues.",
        "From there, users could move into the reports and conversations they needed to investigate further.",
        "The existing analytical capabilities remained available. What changed was the path users took to reach them.",
      ]),
      highlight("We didn't remove complexity from the product. We changed when people had to deal with it."),
      { type: 'comparison', assets: [
          image("robonote-comparison-slider-before-wide", "Original search-driven reports experience"),
          image("robonote-comparison-slider-after-wide", "Redesigned discovery-driven dashboard"),
        ] },
      prose([
        "This was a shift in the product's role: from providing access to conversation data to actively supporting the process of making decisions.",
      ]),
    ]),
    chapter("04", "One system, three perspectives", [
      prose([
        "One of the biggest challenges was designing for people who shared the same underlying data but needed to make very different decisions.",
        "A CEO might need to recognize an emerging organizational risk. A VP might need to understand which department or team was contributing to it. A team manager might need to identify a specific behavior that required coaching.",
        "Giving everyone the same dashboard with different filters would not necessarily address those differences.",
      ]),
      { type: 'gallery', mode: "trio", assets: [
          image("robonote-decision-level-ceo", "CEO decision level", "9 / 11"),
          image("robonote-decision-level-vp", "VP decision level", "9 / 11"),
          image("robonote-decision-level-team-manager", "Team manager decision level", "9 / 11"),
        ] },
      prose([
        "I designed three dedicated dashboard experiences around the decisions each role was responsible for.",
        "The CEO experience focused on organizational health, strategic trends and emerging risks.",
        "The VP experience focused on departmental performance, comparisons and prioritization.",
        "The team manager experience focused on daily performance, agent behavior and opportunities for intervention.",
        "The intention was not to create three unrelated products, but to give each role a relevant perspective on the same system.",
      ]),
      { type: 'gallery', mode: "wide", assets: [
          video("robonote-ceo-dashboard-wide", "CEO dashboard"),
          video("robonote-vp-dashboard-wide", "VP dashboard"),
          video("robonote-team-lead-dashboard-wide", "Team manager dashboard"),
        ] },
      prose([
        "Although the information changed between roles, the dashboards shared a consistent structure.",
        "Each section was designed to help answer a particular question: how we are performing, what is changing, who is leading or falling behind, what patterns are emerging and what requires attention.",
        "This consistency was important because the product needed to remain recognizable across different levels of the organization.",
      ]),
      { type: 'gallery', mode: "stack", assets: [
          image("robonote-dashboard-structure-wide", "Annotated dashboard structure"),
        ] },
      prose([
        "The result was a shared product language with different levels of decision-making depth.",
        "Users could focus on the information relevant to their responsibilities without losing the ability to investigate the underlying data.",
      ]),
    ]),
    chapter("05", "From insight to evidence", [
      prose([
        "A dashboard can help identify a problem, but identifying a problem is not the same as understanding it.",
        "Imagine a sales manager noticing a rise in pricing concerns across customer conversations.",
        "Is the increase concentrated among a few agents? Is it related to how pricing is communicated? Or is it a broader issue with the offer itself?",
        "The manager needs more than a number to answer those questions.",
      ]),
      { type: 'gallery', mode: "wide", assets: [
          image("robonote-evidence-dashboard-wide", "Pricing Concern signal in the dashboard"),
          image("robonote-evidence-table-wide", "Relevant reports table rows"),
          image("robonote-evidence-conversation-wide", "Conversation and contextual evidence"),
        ] },
      prose([
        "The dashboard helps the manager recognize a meaningful signal.",
        "The reports table provides a way to investigate relevant conversations and compare the available information.",
        "The conversation itself provides the context needed to understand what actually happened.",
        "In this example, the manager can examine whether customers are genuinely struggling with the price or whether there is an opportunity to improve how agents handle pricing objections.",
        "The system doesn't need to make that decision on the manager's behalf. It needs to provide enough relevant evidence for the manager to make it confidently.",
      ]),
      highlight("The dashboard tells you where to look. The conversation helps you understand why."),
      { type: 'gallery', mode: "stack", assets: [
          video("robonote-evidence-drill-down-motion", "From the Pricing Concern signal to the report and conversation evidence"),
        ] },
      prose([
        "The reports and conversation views were already valuable parts of Robonote.",
        "The redesign connected them to a more useful starting point, allowing managers to move from discovering a signal to investigating its underlying evidence.",
        "That connection was central to the experience.",
      ]),
    ]),
    chapter("06", "Not everything needed replacing", [
      prose([
        "One of the more interesting lessons came from the first iteration of the new dashboard.",
        "In the effort to move the experience toward decision support, we had moved away from the event-centric structure of the original product.",
        "But events were already familiar to existing users. They were part of how people understood the information and navigated the system.",
        "Removing that familiar entry point created an unnecessary disconnect between the old experience and the new one.",
        "The refined iteration brought trending events back into the dashboard, this time within a more contextual and decision-oriented experience.",
      ]),
      { type: 'gallery', mode: "grid", assets: [
          image("robonote-iteration-before-wide", "First dashboard iteration without the familiar event categories", "9 / 14"),
          image("robonote-iteration-after-wide", "Refined dashboard with trending events restored", "9 / 14"),
        ] },
      prose([
        "The intention was to create a stronger connection between the previous product and the redesigned experience, making the transition more intuitive for existing users.",
        "It was a reminder that a redesign doesn't need to replace everything to create meaningful change.",
      ]),
      highlight("Familiar information doesn't have to lead the experience to remain valuable."),
    ]),
    chapter("07", "Less searching, more understanding", [
      prose([
        "The redesigned experience shifted the product toward a more guided and contextual way of exploring conversation data.",
        "Instead of beginning with a large collection of reports, managers could start with information relevant to their responsibilities, identify meaningful signals and investigate the evidence behind them.",
      ]),
      { type: 'metrics', metrics: [
        { value: '+22%', suffix: '', label: 'Dashboard-first entry' },
        { value: '−8%', suffix: '', label: 'Churn' },
        { value: '−6%', suffix: '', label: 'Post-demo drop-off' },
      ] },
      prose([
        "What I find particularly interesting about this project is that many of the product's most valuable capabilities already existed.",
        "The challenge was connecting those capabilities in a way that better reflected how people recognize problems, investigate information and make decisions.",
        "The project reinforced something I believe is especially important when designing complex products:",
      ]),
      highlight("Good design in complex systems isn't about hiding complexity. It's about helping people navigate it with purpose."),
    ]),
  ],
  metadata: [
    { label: 'Role', value: 'Senior Product Designer / Product Design Lead' },
    { label: 'Duration', value: '3 months' },
    { label: 'Period', value: 'Q1 2026' },
    { label: 'Tools', value: 'Figma, Cursor, Claude Code' },
  ],
}
