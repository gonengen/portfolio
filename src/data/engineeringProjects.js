import coffeeVideo from '@assets/kolko/kolko-coffee.webm'
import coffeePoster from '@assets/kolko/kolko-coffee.png'
import couponVideo from '@assets/kolko/kolko-coupon.webm'
import couponPoster from '@assets/kolko/kolko-coupon.png'
import typographyVideo from '@assets/kolko/kolko-typography.webm'
import typographyPoster from '@assets/kolko/kolko-typography.png'

function galleryPlaceholders(project) {
  return Array.from({ length: 5 }, (_, index) => ({
    id: `${project}-visual-${index + 1}`,
    alt: `Placeholder for project visual ${index + 1}`,
  }))
}

export const engineeringProjects = [
  {
    id: 'design-system',
    name: 'g|one|n',
    description: 'AI-Ready Design System',
    to: '/projects/gonen',
    headline: "A Design System That Isn't Afraid to Be Beautiful",
    subtitle: 'A code-first design system for complex products, visual expression, and creative freedom.',
    gallery: galleryPlaceholders('gonen'),
    chapters: [
      {
        id: 'premise',
        title: 'Beautiful by Design',
        caption: 'The Premise',
        paragraphs: [
          'Consistency and scalability are essential, but somewhere along the way, beauty became optional.',
          'I wanted to build a design system that handles the complexity of real SaaS products while leaving room for emerging trends, visual experimentation, and a little delight.',
        ],
      },
      {
        id: 'experiment',
        title: 'Building With an Agent',
        caption: 'The Experiment',
        paragraphs: [
          'Using Claude Code, I built an AI agent that researches design systems, explores UI trends, and helps develop reusable components.',
          'The agent brings ideas and implementations back to me for review. Together, we create an ongoing cycle of research, design, and development.',
        ],
      },
      {
        id: 'next-chapter',
        title: 'Designed to Evolve',
        caption: 'The Next Chapter',
        paragraphs: [
          'My vision is a system shaped by the people using it. New icons, custom color palettes, emerging visual styles — ideas that can become part of the system over time.',
          'A reliable foundation with plenty of room for individuality.',
        ],
      },
      {
        id: 'signature',
        title: 'About the Name',
        caption: 'The Signature',
        paragraphs: [
          'My name is Gonen. Right in the middle of G-O-N-E-N is ONE.',
          'Different components, styles, and ideas coming together as one.',
          'The name was already there. I just added a couple of curly braces.',
          [{ text: 'g{one}n.', emphasis: 'strong' }],
        ],
      },
    ],
  },
  {
    id: 'animation-skill',
    name: 'Kolko',
    description: 'AI Animation Skill',
    headline: 'A reusable AI skill for creating motion and animations.',
    to: '/projects/kolko',
    repository: 'https://github.com/gonengen/kolko',
    gallery: [
      { id: 'kolko-coffee', type: 'video', src: coffeeVideo, poster: coffeePoster, alt: 'Coffee animation', aspectRatio: '11 / 12' },
      { id: 'kolko-coupon', type: 'video', src: couponVideo, poster: couponPoster, alt: 'Coupon animation', aspectRatio: '11 / 12' },
      { id: 'kolko-typography', type: 'video', src: typographyVideo, poster: typographyPoster, alt: 'Typography animation', aspectRatio: '11 / 12' },
    ],
    chapters: [
      {
        id: 'motivation',
        title: 'The Motivation',
        caption: 'The Premise',
        paragraphs: [
          'Kolko started with a simple idea: what if I could create thoughtful animations just by having a conversation?',
          'I wanted to spend less time explaining how things should move and more time exploring what movement could bring to a design. Getting AI to animate something was surprisingly easy. Getting it to feel right was a different story.',
        ],
      },
      {
        id: 'experiment',
        title: 'Behind the Scenes',
        caption: 'The Experiment',
        paragraphs: [
          'Most of the early experiments happened on my phone, while feeding my son Bamba on a playground swing. I started with a tearing coupon, then moved on to coffee cups, day-and-night toggles, and letters pushing each other around.',
          'Each animation revealed something new about timing, anticipation, and cause and effect. I began turning those observations into reusable instructions rather than solving the same problems from scratch every time.',
        ],
      },
      {
        id: 'method',
        title: 'The Process',
        caption: 'The Method',
        paragraphs: [
          'Those experiments eventually became Kolko, a reusable AI motion-design skill built around four stages: Ideas, Storyboard, Animation, and Self-QA. You can follow the entire process or jump into any stage, depending on what you need.',
          'The skill considers how movement begins, how surrounding elements respond, and how everything settles. Its instructions evolve through experimentation, with explicit design principles, references, and quality checks.',
          'The goal is simple: spend less time explaining the fundamentals, and more time creating something worth watching.',
        ],
      },
    ],
  },
]
