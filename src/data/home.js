import { caseStudyTitles } from './caseStudyTitles'
import { antelopeData } from './antelope'
import robonote from '@assets/home-v4/robonote.webp'
import easy from '@assets/home-v4/easy.webp'
import antelope from '@assets/antelope/session-02/01-hero-poster.webp'

export const projects = [
  {
    id: 'robonote',
    name: 'Robonote',
    category: 'Enterprise SaaS · Product Design',
    headline: caseStudyTitles.robonote.title,
    impact: caseStudyTitles.robonote.impact,
    to: '/case-study/robonote',
    preview: robonote,
  },
  {
    id: 'easy',
    name: 'Easy',
    category: 'Consumer App · Product Design',
    headline: caseStudyTitles.easy.title,
    impact: caseStudyTitles.easy.impact,
    to: '/case-study/easy',
    preview: easy,
  },
  {
    id: 'antelope',
    name: 'Antelope',
    category: 'Brand Identity',
    headline: antelopeData.title,
    to: '/case-study/antelope',
    preview: antelope,
  },
]

export const engineeringProjects = [
  {
    id: 'design-system',
    name: 'Design System',
    category: 'Design Systems · AI · Code',
    headline: 'A design system that lives where the product is built.',
  },
  {
    id: 'animation-skill',
    name: 'Animation Skill',
    category: 'AI · Motion Design',
    headline: 'A reusable AI skill for creating motion and animations.',
  },
]
