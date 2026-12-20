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
    gallery: galleryPlaceholders('kolko'),
    paragraphs: [
      'Kolko is a dedicated AI animation skill. This section will explain why I made it and what I found challenging about producing high-quality motion with AI.',
      'I’ll walk through how I designed and built the skill, how a structured workflow differs from generic prompts, and what I learned through iteration.',
    ],
  },
]
