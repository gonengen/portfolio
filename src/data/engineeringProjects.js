function galleryPlaceholders(project) {
  return Array.from({ length: 5 }, (_, index) => ({
    id: `${project}-visual-${index + 1}`,
    alt: `Placeholder for project visual ${index + 1}`,
  }))
}

export const engineeringProjects = [
  {
    id: 'design-system',
    name: 'G/ONE/N',
    description: 'Open-Source Design System',
    to: '/projects/gonen',
    repository: 'https://github.com/gonengen/gonen-design-system',
    gallery: galleryPlaceholders('gonen'),
    paragraphs: [
      'G/ONE/N is a code-first design system. This section will explain why I wanted to build another design system and how I thought about customization from the start.',
      'I’ll share how the work moved between design and implementation, what changed along the way, and what I learned from building it.',
    ],
  },
  {
    id: 'animation-skill',
    name: 'Kolko',
    description: 'AI Animation Skill',
    to: '/projects/kolko',
    gallery: galleryPlaceholders('kolko'),
    paragraphs: [
      'Kolko is a dedicated AI animation skill. This section will explain why I made it and what I found challenging about producing high-quality motion with AI.',
      'I’ll walk through how I designed and built the skill, how it addresses those challenges, and what I learned along the way.',
    ],
  },
]
