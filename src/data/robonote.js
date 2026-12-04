import heroImage from '@assets/robonote/robonote-case_study-hero-wide.png'
import researchInsightImage from '@assets/robonote/robonote-solution-dashboard-decision-level-wide.png'
import overviewImage from '@assets/robonote/robonote-solution-dashboard-overview-wide.png'
import teamLeadImage from '@assets/robonote/robonote-solution-dashboard-team-lead-wide.png'
import vpImage from '@assets/robonote/robonote-solution-dashboard-vp-wide.png'
import trendingImage from '@assets/robonote/robonote-Trendingl-wide.png'
import executiveActionImage from '@assets/robonote/robonote-Executive Action Centerl-wide.png'
import goalsImage from '@assets/robonote/robonote-Departmental Goals-wide.png'
import strategicTrendsImage from '@assets/robonote/robonote-Strategic Trend-wide.png'
import relatedSignalImage from '@assets/robonote/robonote-Related Signal-wide.png'
import agentPerformanceImage from '@assets/robonote/robonote-Agent Performance Overview-wide.png'

const image = (id, src, alt, aspectRatio = '8 / 5') => ({ id, src, alt, aspectRatio })
const missing = (id, title, purpose, framing) => ({
  id,
  aspectRatio: '8 / 5',
  placeholder: { title, purpose, framing },
})
const prose = (id, paragraphs, heading) => ({ id, type: 'prose', heading, paragraphs })
const media = (id, assets, width = 'full') => ({ id, type: 'media', assets, width })

export const robonoteData = {
  layout: 'editorial',
  name: 'Robonote',
  title: 'Giving each team a clearer place to start',
  category: 'Product Design',
  hero: image('robonote-hero', heroImage, 'The final Robonote team lead dashboard', '2528 / 1280'),
  mediaCornerRadius: 16,
  narrative: [
    prose('where-people-landed', [
      'Robonote turns millions of customer conversations into data that companies can use to understand how their teams are doing. Once customers finished onboarding, they landed in a workspace full of events, tables, and filters. There was plenty to look through. It was much harder to tell what deserved their attention first.',
      'I wondered if the starting point was the problem. A CEO and a team manager could be looking at the same calls and need completely different things from them.',
    ]),
    media('original-interface', [
      missing('robonote-original', 'Original, event-heavy workspace',
        'Show where customers landed after onboarding, with the events table, filters, and default information hierarchy in view.',
        'Wide desktop screenshot · 16:10 · Keep the table header and filters visible.'),
    ], 'inset'),
    prose('research', [
      'I worked with Customer Success to look at product analytics and talk to customers. Engagement fell sharply right after onboarding. In the interviews, I asked how people actually decided what to pay attention to. Their answers gave the drop-off some context.',
      'CEOs wanted a quick read on how the business was doing. VPs wanted to see whether a pattern held across departments or over time. Team managers wanted to know which person needed help and what they could bring into their next one-on-one. All three could start from the same data. They just needed it at different levels of detail.',
    ]),
    media('decision-framework', [
      image('robonote-decision-framework', researchInsightImage, 'Decision framework comparing the questions, scope, and time horizon of CEOs, VPs, and team managers'),
    ], 'inset'),
    prose('redesigning-the-entry', [
      'I proposed making the dashboard the first screen people saw. I brought the engagement data and the interviews to the CEO, CTO, and VP of R&D to make the case for changing the entry point. The CEO helped me connect what we had heard to recurring customer pain points and business priorities. The CTO helped me work out what the existing platform could support.',
      'One option was a single dashboard with filters for each role. It would have been more flexible, but it would still have asked people to pick the right view before they could get anything out of it. I chose three dedicated views. We gave up some control over the starting screen in exchange for a first view that was already relevant to the person opening it.',
    ], 'A different first screen'),
    media('entry-point-comparison', [
      missing('robonote-entry-comparison', 'Before and after: the first screen',
        'Compare the old table-first entry with the redesigned dashboard. Show what people had to find for themselves before and what is visible on arrival now.',
        'Side-by-side desktop crops · 16:10 overall · Match the zoom and emphasize the top of each screen.'),
    ]),
    prose('organizing-the-screen', [
      'I worked closely with the VP of R&D on how these views would behave. I started by writing out the question each area needed to answer. That made it easier to decide what belonged on the screen and what could wait until someone wanted to go deeper.',
    ]),
    media('dashboard-questions', [
      image('robonote-role-questions', overviewImage, 'Annotated dashboard showing the questions each part of the interface answers'),
    ], 'inset'),
    prose('team-manager', [
      'Take the team manager. A change in the team’s numbers might be worth a look, but it doesn’t tell you who needs help. I put individual performance next to the team view so a manager could connect a change to a specific person and see what to follow up on. That’s a much better starting point for a one-on-one than a team average.',
    ], 'What I put in front of each role'),
    media('manager-views', [
      image('robonote-team-dashboard', teamLeadImage, 'Team lead dashboard with team performance and agent follow-up'),
      image('robonote-agent-performance', agentPerformanceImage, 'Agent Performance Overview showing individual issues a manager can follow up on'),
    ], 'feature'),
    prose('vp-view', [
      'A VP is looking at a different time horizon. I put departmental results next to their targets so a percentage meant something on its own. I also gave changes over time some context. A dip is easier to investigate when you can see what was happening around it and whether it was isolated or showing up across teams.',
    ]),
    media('vp-dashboard', [
      image('robonote-vp-dashboard', vpImage, 'VP dashboard with departmental performance, goals, and trends'),
    ]),
    media('vp-details', [
      image('robonote-department-goals', goalsImage, 'Departmental Goals comparing current performance with explicit targets', '3584 / 1664'),
      image('robonote-strategic-trends', strategicTrendsImage, 'Strategic Trends chart with context attached to a change over time', '3584 / 1603'),
    ], 'pair'),
    prose('signal-details', [
      'Sometimes the context was in another department. If a related signal changed how a VP might read an event, I brought it into their own view rather than sending them off to look for it. For issues that needed action, the Executive Action Center showed urgency, ownership, and status. You could see what needed attention and whether someone was already on it.',
    ]),
    media('signal-views', [
      image('robonote-related-signals', relatedSignalImage, 'Related Signals showing relevant context from elsewhere in the organization', '3584 / 1603'),
      image('robonote-executive-action', executiveActionImage, 'Executive Action Center showing issue priority, ownership, and status'),
    ], 'pair'),
    prose('restoring-familiar-context', [
      'In the first version, I removed the familiar events and categories entirely. Stakeholders questioned how much of the old workflow we were asking customers to leave behind. Testing helped me see why: people found the new dashboard easier to understand, but they still looked for familiar events to make sense of what it was telling them.',
      'I brought those events back as supporting context. People could still recognize the categories they knew and use them to check what they were seeing. They just didn’t have to start in the table anymore.',
    ], 'I took out something people relied on'),
    media('iteration-comparison', [
      missing('robonote-iteration-comparison', 'First dashboard iteration vs. the final version',
        'Show the same view before events and categories returned and after they were added back as context. Make it clear that the dashboard still comes first.',
        'Side-by-side desktop crops · 16:10 overall · Match the view and scale in both versions.'),
      image('robonote-trending-events', trendingImage, 'Trending Events panel showing familiar event categories in the final dashboard'),
    ], 'feature'),
    prose('what-changed', [
      'After the redesign, dashboard-first entry increased by 22%. Churn fell by 8%, and post-demo drop-off fell by 6%.',
      'I came away thinking differently about what makes a complex product feel clear. Getting someone to the right view is only part of the job. Once they’re there, they need enough of the story behind the numbers to trust what they see and decide what to do with it.',
    ]),
  ],
  metadata: [
    { label: 'Role', value: 'Senior Product Designer (Lead)' },
    { label: 'Timeline', value: '3 Months (Q1 2026)' },
    { label: 'Tools', value: 'Figma, Cursor, Claude Code' },
  ],
}
