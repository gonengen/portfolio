import { antelopeMedia } from './antelopeMedia'

function artworkRange(start, end) {
  return Array.from({ length: end - start + 1 }, (_, index) => start + index)
}

function section(id, heading, mode, artworkIds, body) {
  return {
    id,
    heading,
    chapter: true,
    caption: id === '02' ? 'Prologue' : id === '13' ? 'Epilogue' : `Chapter ${String(Number(id) - 2).padStart(2, '0')}`,
    body,
    galleries: [{
      mode,
      assets: artworkIds.map((index) => antelopeMedia[index]),
    }],
  }
}

export const antelopeData = {
  layout: 'editorial',
  title: 'Turning a CRM brand into a distinctive visual identity',
  category: 'Brand Identity',
  editorialStyle: 'branding',
  role: 'Brand Designer',
  mediaCornerRadius: 16,
  openingMetrics: [
    { value: '~17%', suffix: '', label: 'Increase in Social Media Clicks', detail: 'Within one quarter' },
    { value: '~20%', suffix: '', label: 'Increase in Sales Team Hires', detail: 'Within one quarter' },
  ],
  name: 'Antelope',
  hideGalleryScrollIndicators: true,
  hero: antelopeMedia[1],
  sections: [
    section('02', 'Brand Identity', 'grid', artworkRange(2, 3), [
      'Antelope brings calls, automation, and customer relationships together for sales and retention teams. The identity builds on its existing mark with geometric forms, expressive photography, and motion.',
    ]),
    section('03', 'Web Design', 'stack', artworkRange(8, 10), [
      'The website brings the identity into motion. Across three screens, bold type and geometric forms establish a visual rhythm as the site introduces Antelope and its product.',
    ]),
    section('04', 'Social Media', 'grid', artworkRange(23, 26), [
      'Antelope needed to recruit sales professionals, so supporting recruitment was one goal of the social campaigns. A set of animated shapes gave the campaign posts and stories a consistent look.',
      'Over the quarter following the new campaigns, social media clicks rose by about 17% and sales team hires by about 20%.',
    ]),
    section('05', 'Brand in Action', 'scroll', [4, 5, 6, 7, 41, 42], [
      'Oversized graphics, apparel, and takeaway cups bring the identity into the workplace. The same shapes and colors carry across objects people see up close and graphics they see from across the room.',
    ]),
    section('06', 'Iconography', 'grid', artworkRange(15, 18), [
      'The icons draw on the same geometry as the wider identity. Each is built in two versions, a clean outline and a lime-accent treatment that highlights a single detail.',
    ]),
    section('07', 'Iconography in Detail', 'carousel', artworkRange(19, 22), [
      'The two icon styles carry through to everyday subjects and taller layouts. Seeing them side by side shows how much a small hit of lime can change the emphasis.',
    ]),
    section('08', 'Typography', 'grid', artworkRange(30, 33), [
      'Funnel Display gives headlines a geometric structure with softer details. The weight and letterform studies show where the typeface feels deliberate and where it has room to be playful.',
    ]),
    section('09', 'Typography in Practice', 'carousel', artworkRange(34, 36), [
      'The same typeface works across social posts, vertical stories, and the website. Scale and weight change with the format, keeping the reading order clear in each layout.',
    ]),
    section('10', 'Stickers', 'carousel', artworkRange(27, 29), [
      'The sticker set takes individual symbols and short messages from the identity and gives each its own composition. Together, they show the more playful side of the system.',
    ]),
    section('11', 'Color System', 'grid', artworkRange(13, 14), [
      'Midnight navy sets the base, electric lime draws the eye, and white gives the palette room. The color studies show how those roles shift across different applications.',
    ]),
    section('12', 'Merchandise', 'carousel', artworkRange(37, 40), [
      'A sculptural mouse pad, embroidered cap, patterned socks, and tote bag put the identity on different materials. Each object uses a different part of the system.',
    ]),
    section('13', 'Logo System', 'carousel', artworkRange(44, 49), [
      'Construction, clear space, and size studies show how the existing mark is used. The guidelines cover both the standalone symbol and the full signature across different sizes.',
    ]),
  ],
}
