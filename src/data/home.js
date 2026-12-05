import { caseStudyTitles } from './caseStudyTitles'
import robonote from '@assets/home-v4/robonote.webp'
import easy from '@assets/home-v4/easy.webp'
import secureStay from '@assets/home-v4/secure-stay.webp'
import brod from '@assets/home-v4/brod.webp'
import illustration from '@assets/home-v4/illustration.webp'

const robonoteMedia = { src: robonote, alt: 'Robonote conversation intelligence dashboard', tone: 'mint' }
const easyMedia = { src: easy, alt: 'Three screens from the Easy deals experience', tone: 'lilac' }
const secureStayMedia = { src: secureStay, alt: 'Secure Stay fleet overview and performance dashboard', tone: 'lilac' }
const brodMedia = { src: brod, alt: 'BRØD campaign artwork with the line “Bring good bread.”', tone: 'peach' }
const illustrationMedia = { src: illustration, alt: 'An illustrated translucent guitar pick with a lightning bolt', tone: 'lilac' }
const aiMedia = { label: 'AI-built experience preview pending', tone: 'ink' }
const systemMedia = { label: 'Design system preview pending', tone: 'mint' }

export const projects = [
  {
    id: 'robonote',
    name: 'Robonote',
    category: 'Product Design · B2B SaaS',
    headline: caseStudyTitles.robonote.title,
    impact: caseStudyTitles.robonote.impact,
    to: '/case-study/robonote',
    media: robonoteMedia,
  },
  {
    id: 'easy',
    name: 'Easy',
    category: 'Product Design · Consumer App',
    headline: caseStudyTitles.easy.title,
    impact: caseStudyTitles.easy.impact,
    to: '/case-study/easy',
    media: easyMedia,
  },
  {
    id: 'secure-stay',
    name: 'Secure Stay',
    category: 'Product Design · AI Governance',
    headline: 'Helping security teams get from an alert to an answer.',
    to: '/case-study/secure-stay',
    media: secureStayMedia,
  },
  {
    id: 'design-system',
    name: 'Design System',
    category: 'AI · Design Systems · Code',
    headline: 'A design system that lives where the product is built.',
    media: systemMedia,
  },
  {
    id: 'branding',
    name: 'Branding',
    category: 'Brand Identity · Digital · Motion',
    headline: 'A collection of identities, websites, and things that move.',
    media: brodMedia,
  },
]

export const gallery = [
  { id: 'product', media: robonoteMedia, to: '/case-study/robonote' },
  { id: 'brand', media: brodMedia, to: '/brod' },
  { id: 'illustration', media: illustrationMedia },
  { id: 'ai', media: aiMedia },
]
