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
      { id: 'kolko-coffee', type: 'video', src: coffeeVideo, poster: coffeePoster, alt: 'Coffee animation', aspectRatio: '1 / 1' },
      { id: 'kolko-coupon', type: 'video', src: couponVideo, poster: couponPoster, alt: 'Coupon animation', aspectRatio: '1 / 1' },
      { id: 'kolko-typography', type: 'video', src: typographyVideo, poster: typographyPoster, alt: 'Typography animation', aspectRatio: '1 / 1' },
    ],
    paragraphs: [
      'Kolko is a dedicated AI animation skill. This section will explain why I made it and what I found challenging about producing high-quality motion with AI.',
      'I’ll walk through how I designed and built the skill, how a structured workflow differs from generic prompts, and what I learned through iteration.',
    ],
  },
]
