import robonote from '@assets/home-v4/robonote.webp'
import easy from '@assets/home-v4/easy.webp'
import secureStay from '@assets/home-v4/secure-stay.webp'
import brod from '@assets/home-v4/brod.webp'
import brodCampaign from '@assets/home-v4/brod-campaign.webp'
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
    headline: 'Millions of conversations. Three very different ways to make sense of them.',
    description: 'A new entry point for executives and managers who needed to know where to focus.',
    to: '/case-study/robonote',
    media: robonoteMedia,
  },
  {
    id: 'easy',
    name: 'Easy',
    category: 'Product Design · Consumer App',
    headline: 'Making good offers easier to find, understand, and trust.',
    description: 'Rethinking the experience of discovering and using local deals.',
    to: '/case-study/easy',
    media: easyMedia,
  },
  {
    id: 'secure-stay',
    name: 'Secure Stay',
    category: 'Product Design · AI Governance',
    headline: 'Helping security teams get from an alert to an answer.',
    description: 'A clearer way to investigate incidents and move toward resolution.',
    to: '/case-study/secure-stay',
    media: secureStayMedia,
  },
  {
    id: 'design-system',
    name: 'Design System',
    category: 'AI · Design Systems · Code',
    headline: 'A design system that lives where the product is built.',
    description: 'Building the foundations for consistent experiences directly in code, with AI as part of the workflow.',
    media: systemMedia,
  },
  {
    id: 'branding',
    name: 'Branding',
    category: 'Brand Identity · Digital · Motion',
    headline: 'A collection of identities, websites, and things that move.',
    description: 'Selected visual work from different brands and projects.',
    media: brodMedia,
  },
]

export const gallery = [
  { id: 'product', media: robonoteMedia, to: '/case-study/robonote' },
  { id: 'brand', media: brodMedia, to: '/brod' },
  { id: 'illustration', media: illustrationMedia },
  { id: 'ai', media: aiMedia },
]

export const capabilities = [
  {
    id: 'product',
    title: 'Product Design',
    description: "From figuring out what people need to designing the details they'll use every day.",
    media: easyMedia,
  },
  {
    id: 'brand',
    title: 'Brand Identity',
    description: 'Finding the right personality for a business and making it recognizable wherever it shows up.',
    media: {
      src: brodCampaign,
      alt: 'BRØD campaign artwork with the line “Made today.”',
      tone: 'peach',
    },
  },
  {
    id: 'websites',
    title: 'Websites',
    description: 'Starting from scratch or giving an existing site a much-needed rethink.',
    media: { label: 'Website preview pending', tone: 'paper' },
  },
  {
    id: 'motion',
    title: 'Motion & Illustration',
    description: 'Explaining ideas, adding personality, and making digital experiences feel alive.',
    media: illustrationMedia,
  },
  {
    id: 'ai',
    title: 'AI & Building',
    description: 'Using AI, code, and custom tools to get working ideas in front of people sooner.',
    media: aiMedia,
  },
  {
    id: 'systems',
    title: 'Design Systems',
    description: 'Creating reusable foundations that help products grow without losing consistency.',
    media: systemMedia,
  },
]
