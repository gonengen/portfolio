import { antelopeMedia } from './antelopeMedia'

export const antelopeData = {
  layout: 'editorial',
  title: 'Turning a CRM brand into a distinctive visual identity',
  category: 'Brand Identity',
  name: 'Antelope',
  hero: antelopeMedia['00'][0],
  sections: [
    {
      id: '00',
      heading: 'Overview',
      body: [
        'Antelope is a CRM platform designed for sales and retention teams, bringing calls, automation and customer relationships into one place.',
        'The challenge was to create a distinctive identity for a product operating in a highly functional, technology-driven space. Building on the existing logo, I developed a visual system that captures the energy of sales teams through bold colors, geometric shapes, expressive photography and motion.',
        'The result is a cohesive identity that feels confident, dynamic and human, with the flexibility to extend across digital and physical experiences.',
      ],
    },
    {
      id: '01',
      heading: 'Logo & Symbol',
      body: [
        'The existing mark combines the letter A with the silhouette of an antelope, expressing speed and agility. Refined proportions establish the foundation for the wider identity.',
      ],
      media: antelopeMedia['01'],
    },
    {
      id: '02',
      heading: 'Brand in Action',
      body: [
        'Expressive photography, oversized graphics and playful branded objects bring personality into the workplace. The identity extends beyond the screen, turning everyday objects into recognizable expressions of the brand.',
      ],
      galleries: [
        { mode: 'scroll', assets: antelopeMedia['02'].slice(0, 4) },
        { mode: 'carousel', assets: antelopeMedia['02'].slice(4, 10) },
        { mode: 'grid', assets: antelopeMedia['02'].slice(10) },
      ],
    },
    {
      id: '05',
      heading: 'Brand in Motion',
      body: [
        'Inspired by the rhythm of conversations, a family of geometric shapes forms the foundation of a dynamic visual language.',
        'Expansion, rotation and transformation bring these forms to life. Modular compositions reflect the continuous flow of conversations, while individual graphic events introduce moments of change and emphasis.',
        'The same visual language extends into three-dimensional explorations, adding depth without losing the simplicity of the original geometry.',
      ],
      media: antelopeMedia['05'],
    },
    {
      id: '06',
      heading: 'Iconography',
      body: [
        'A custom geometric icon system built around simple forms and consistent proportions. Two complementary styles — minimal outline and electric lime accents — connect functional product iconography with the wider brand identity.',
      ],
      media: antelopeMedia['06'],
    },
    {
      id: '07',
      heading: 'Digital Presence',
      body: [
        'Bold typography, expressive messaging and flexible graphic compositions extend the identity across digital touchpoints. From social campaigns to the smallest browser icon, the visual language remains recognizable at different scales.',
      ],
      media: antelopeMedia['07'],
    },
    {
      id: '08',
      heading: 'Typography',
      body: [
        'Funnel Display balances geometric precision with human character, giving the brand a confident yet approachable voice.',
        'The typography explorations highlight the relationship between letterforms, weights and distinctive details, connecting the typeface to the geometric language of the identity.',
      ],
      media: antelopeMedia['08'],
    },
    {
      id: '09',
      heading: 'Color Palette',
      body: [
        'Midnight navy provides depth and focus, electric lime introduces energy, and white creates space for both to stand out.',
        'Together, the three colors create a distinctive identity that balances technical precision with a more expressive, playful character.',
      ],
      media: antelopeMedia['09'],
    },
    {
      id: '10',
      heading: 'Brand Guidelines',
      body: [
        'A consistent system of proportions, spacing and construction rules allows the identity to scale across formats and applications while maintaining its visual character.',
      ],
      media: antelopeMedia['10'],
    },
  ],
}
