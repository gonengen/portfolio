import { caseStudyTitles } from './caseStudyTitles'
import heroImage from '@assets/robonote/robonote-case_study-hero-wide.png'
import overviewImage from '@assets/robonote/robonote-solution-dashboard-overview-wide.png'
import teamLeadImage from '@assets/robonote/robonote-solution-dashboard-team-lead-wide.png'
import vpImage from '@assets/robonote/robonote-solution-dashboard-vp-wide.png'
import ceoImage from '@assets/robonote/robonote-solution-dashboard-ceo-wide.png'
import trendingImage from '@assets/robonote/robonote-Trendingl-wide.png'
import executiveActionImage from '@assets/robonote/robonote-Executive Action Centerl-wide.png'
import goalsImage from '@assets/robonote/robonote-Departmental Goals-wide.png'
import strategicTrendsImage from '@assets/robonote/robonote-Strategic Trend-wide.png'
import relatedSignalImage from '@assets/robonote/robonote-Related Signal-wide.png'
import agentPerformanceImage from '@assets/robonote/robonote-Agent Performance Overview-wide.png'

const image = (id, src, alt, aspectRatio = '8 / 5') => ({ id, src, alt, aspectRatio })
const missing = (id, title, purpose, framing) => ({
  id, aspectRatio: '8 / 5', placeholder: { title, purpose, framing },
})
const prose = (id, paragraphs, heading) => ({ id, type: 'prose', heading, paragraphs })
const media = (id, assets, width = 'full', label) => ({ id, type: 'media', assets, width, label })
const highlight = (id, variant, text) => ({ id, type: 'highlight', variant, text })
const strong = (text) => ({ emphasis: 'strong', text })
const italic = (text) => ({ emphasis: 'italic', text })

export const robonoteData = {
  layout: 'editorial',
  name: 'Robonote',
  ...caseStudyTitles.robonote,
  category: 'Product Design',
  hero: image('robonote-hero', heroImage, 'The final Robonote team lead dashboard', '2528 / 1280'),
  mediaCornerRadius: 16,
  narrative: [
    prose('where-people-landed', [
      ['Robonote turns millions of customer conversations into data that companies can use to understand how their teams are doing. After onboarding, customers landed in ', strong('a workspace full of events, tables, and filters'), '. With that much to look through, it was hard to tell where to start.'],
      ['Engagement fell sharply right after onboarding. ', italic('I wondered if the starting point was part of the problem.'), ' A CEO and a team manager could be looking at the same calls and need completely different things from them.'],
    ]),
    prose('research', [
      'I worked with Customer Success to look at product analytics and talk to customers. In the interviews, I asked how they decided what needed their attention.',
      ['CEOs wanted a quick read on how the business was doing. VPs wanted to see whether a pattern held across departments or over time. Team managers wanted to know ', strong('who needed help and what they could bring into the next one-on-one'), '.'],
    ]),
    highlight('same-data', 'pull-quote', 'The same conversations could tell a CEO how the business was doing, and a manager who needed help today.'),
    prose('redesigning-the-entry', [
      [strong('I proposed making the dashboard the first screen people saw.'), ' I brought the engagement data and customer interviews to the CEO, CTO, and VP of R&D to make the case for changing where people landed.'],
      'The CEO helped me connect what we’d heard to recurring customer problems and business priorities. The CTO helped me work out what the existing platform could support.',
      ['One option was a single dashboard with role filters. It would have been more flexible, but it would still have asked people to pick the right view themselves. I chose ', strong('three dedicated views'), ' so each person could start with what mattered to their role.'],
    ], 'A different first screen'),
    media('entry-point-comparison', [
      missing('robonote-original', 'Original, event-heavy workspace',
        'Show the events table and filters people saw after onboarding.',
        '16:10 desktop crop · Match the scale of the final dashboard and keep the top of the table in frame.'),
      image('robonote-entry-dashboard', ceoImage, 'After: the final executive dashboard, with business health, strategic trends, and relevant events visible on arrival'),
    ], 'comparison', 'Original event-first workspace compared with the dashboard-first experience'),
    prose('organizing-the-screen', [
      'I worked closely with the VP of R&D on how these views would behave. We used the questions people came in with to decide what belonged on the dashboard and what could wait until someone wanted to look closer.',
    ], 'What each role needed to see'),
    media('dashboard-questions', [
      image('robonote-role-questions', overviewImage, 'Annotated dashboard with the question that each part of the interface answers'),
    ], 'inset'),
    prose('comparing-role-views', [
      'A team manager could go from a change in the team’s numbers to a specific person who needed support. That gave them something concrete to work with in their next one-on-one.',
      'A VP could see departmental performance against a target and follow a trend over time. The starting question was different: was this a one-off, or was the same thing happening across teams?',
    ]),
    media('role-comparison', [
      image('robonote-team-dashboard', teamLeadImage, 'Team lead dashboard focused on team performance and individual agent follow-up'),
      image('robonote-vp-dashboard', vpImage, 'VP dashboard focused on departmental performance, targets, and trends across teams'),
    ], 'comparison', 'Team lead and VP dashboards side by side'),
    prose('evidence-in-context', [
      'In the manager’s view, the Agent Performance Overview made it easier to see which issue to follow up on. In the VP’s view, I put departmental results next to their targets and showed what was happening around a rise or dip.',
    ]),
    media('dashboard-details', [
      image('robonote-agent-performance', agentPerformanceImage, 'Agent Performance Overview with individual issues for a manager to follow up on'),
      image('robonote-department-goals', goalsImage, 'Departmental Goals with current performance next to explicit targets', '3584 / 1664'),
      image('robonote-strategic-trends', strategicTrendsImage, 'Strategic Trends with context attached to a change over time', '3584 / 1603'),
    ], 'detail-spread', 'Close-ups of agent performance, departmental goals, and strategic trends'),
    prose('signal-details', [
      'Sometimes the context was in another department. If a related signal changed how a VP might read an event, I brought it into their view so they didn’t have to go looking for it.',
      'The Executive Action Center took the next step for issues that needed action. It showed urgency, who owned the issue, and whether someone was already on it.',
    ]),
    media('signal-views', [
      image('robonote-related-signals', relatedSignalImage, 'Related Signals showing relevant context from elsewhere in the organization', '3584 / 1603'),
      image('robonote-executive-action', executiveActionImage, 'Executive Action Center showing issue priority, ownership, and status'),
    ], 'pair'),
    prose('restoring-familiar-context', [
      'In the first version, I took out the familiar events and categories. Stakeholders questioned how much of the old workflow we were asking customers to leave behind.',
      ['In usability testing, people found the new dashboard easier to understand. But they still looked for the ', strong('event categories they recognized'), ' to get their bearings and check what the dashboard was telling them.'],
    ], 'What I brought back'),
    highlight('familiar-events', 'insight', 'I’d taken out something people used to make sense of their data.'),
    prose('final-iteration', [
      'I brought those categories back in the Trending panel, alongside the numbers people had come to see. Customers could still check the events they knew without having to start in the table.',
    ]),
    media('iteration-comparison', [
      missing('robonote-first-iteration', 'Early dashboard without event categories',
        'Show the same dashboard area before the familiar categories came back.',
        '16:10 crop · Match the zoom and panel placement in the final detail.'),
      image('robonote-trending-events', trendingImage, 'Final dashboard detail: the Trending panel restores recognizable event categories beside the dashboard metrics'),
    ], 'comparison', 'Early dashboard iteration compared with the restored event categories'),
    prose('what-changed', [
      ['After the redesign, ', strong('dashboard-first entry increased by 22%'), '. ', strong('Churn fell by 8%'), ', and ', strong('post-demo drop-off fell by 6%'), '.'],
      'I still think about how quickly I removed the old categories. I’d made it easier to find the right numbers, but people also needed a way to check those numbers against something they already understood.',
    ], 'What changed after launch'),
  ],
  metadata: [
    { label: 'Role', value: 'Senior Product Designer (Lead)' },
    { label: 'Timeline', value: '3 Months (Q1 2026)' },
    { label: 'Tools', value: 'Figma, Cursor, Claude Code' },
  ],
}
