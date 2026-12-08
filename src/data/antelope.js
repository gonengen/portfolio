import { antelopeMedia } from './antelopeMedia'

function artworkRange(start, end) {
  return Array.from({ length: end - start + 1 }, (_, index) => start + index)
}

function section(id, heading, caption, mode, artworkIds, body = []) {
  return {
    id,
    heading,
    caption,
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
  name: 'Antelope',
  mediaCornerRadius: 16,
  hideGalleryScrollIndicators: true,
  hero: antelopeMedia[1],
  sections: [
    section('02', 'Brand Identity', 'Favicon Variations', 'grid', artworkRange(2, 3), [
      'Antelope brings calls, automation, and customer relationships together for sales and retention teams. The identity builds on its existing mark with geometric forms, expressive photography, and motion.',
    ]),
    section('03', 'Web Design', 'Three Screens in Motion', 'stack', artworkRange(8, 10), [
      'The website brings the identity into motion. Across three screens, bold type and geometric forms establish a visual rhythm as the site introduces Antelope and its product.',
    ]),
    section('04', 'Social Media', 'Posts & Stories', 'grid', artworkRange(23, 26), [
      'A small set of shapes gives Antelope’s posts and stories a shared visual language. In motion, those shapes stack, shift, and transform from one frame to the next.',
    ]),
    section('05', 'Brand in Action', 'Workplace Graphics & Objects', 'scroll', [4, 5, 6, 7, 41, 42], [
      'Oversized graphics, apparel, and takeaway cups bring the identity into the workplace. The same shapes and colors carry across objects people see up close and graphics they see from across the room.',
    ]),
    section('06', 'Iconography', 'Animated Icon Builds', 'grid', artworkRange(15, 18), [
      'The icons draw on the same geometry as the wider identity. Each is built in two versions, a clean outline and a lime-accent treatment that highlights a single detail.',
    ]),
    section('07', 'Iconography in Detail', 'Outline & Lime', 'carousel', artworkRange(19, 22), [
      'The two icon styles carry through to everyday subjects and taller layouts. Seeing them side by side shows how much a small hit of lime can change the emphasis.',
    ]),
    section('08', 'Typography', 'Weights & Letterforms', 'grid', artworkRange(30, 33), [
      'Funnel Display gives headlines a geometric structure with softer details. The weight and letterform studies show where the typeface feels deliberate and where it has room to be playful.',
    ]),
    section('09', 'Typography in Practice', 'Social & Web Layouts', 'carousel', artworkRange(34, 36), [
      'The same typeface works across social posts, vertical stories, and the website. Scale and weight change with the format, keeping the reading order clear in each layout.',
    ]),
    section('10', 'Color System', 'Palette in Use', 'grid', artworkRange(13, 14), [
      'Midnight navy sets the base, electric lime draws the eye, and white gives the palette room. The color studies show how those roles shift across different applications.',
    ]),
    section('11', 'Stickers', 'Symbols & Messages', 'carousel', artworkRange(27, 29), [
      'The sticker set takes individual symbols and short messages from the identity and gives each its own composition. Together, they show the more playful side of the system.',
    ]),
    section('12', 'Merchandise', 'Apparel & Accessories', 'carousel', artworkRange(37, 40), [
      'A sculptural mouse pad, embroidered cap, patterned socks, and tote bag put the identity on different materials. Each object uses a different part of the system.',
    ]),
    section('13', 'Logo System', 'Construction & Clear Space', 'carousel', artworkRange(44, 49), [
      'Construction, clear space, and size studies show how the existing mark is used. The guidelines cover both the standalone symbol and the full signature across different sizes.',
    ]),
  ],
}
