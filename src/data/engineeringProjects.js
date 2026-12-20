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
    headline: 'A design system that lives where the product is built.',
    gallery: galleryPlaceholders('gonen'),
    paragraphs: [
      'g|one|n is a code-first design system. This section will explain why I wanted to build another design system and how I thought about customization and visual quality.',
      'I’ll share how the work moved between design and implementation, where AI-assisted development fits into that process, and what I learned from building it.',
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
