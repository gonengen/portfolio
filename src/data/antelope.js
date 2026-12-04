import { antelopeMedia } from './antelopeMedia'

function section(id, heading, caption, mode, start, end, body = [], groupSize) {
  return {
    id,
    heading,
    caption,
    body,
    galleries: [{
      mode,
      groupSize,
      assets: Array.from({ length: end - start + 1 }, (_, index) => antelopeMedia[start + index]),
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
    section('02', 'Brand Identity', 'Identity', 'grid', 2, 3, [
      'Antelope brings calls, automation and customer relationships together for sales and retention teams. The identity builds on its existing mark, combining geometric forms, expressive photography and motion.',
    ]),
    section('03', 'Brand in Action', 'Applications', 'scroll', 4, 7, [
      'Oversized graphics and everyday objects bring the identity into the workplace.',
    ]),
    section('04', 'Web Design', 'Digital', 'stack', 8, 12),
    section('05', 'Color System', 'Identity', 'grid', 13, 14, [
      'Midnight navy provides depth, electric lime adds energy and white gives both room.',
    ]),
    section('06', 'Iconography', 'Identity', 'grid', 15, 18, [
      'Simple geometry ties the outline and lime-accent icon sets to the wider identity.',
    ]),
    section('07', 'Iconography in Detail', 'Identity', 'carousel', 19, 22, [], 2),
    section('08', 'Social Media', 'Motion', 'grid', 23, 26, [
      'Modular forms translate the rhythm of sales conversations into motion.',
    ]),
    section('09', 'Stickers', 'Applications', 'carousel', 27, 29),
    section('10', 'Typography', 'Identity', 'grid', 30, 33, [
      'Funnel Display balances geometric precision with human character.',
    ]),
    section('11', 'Typography in Practice', 'Applications', 'carousel', 34, 36),
    section('12', 'Merchandise', 'Applications', 'carousel', 37, 40),
    section('13', 'Brand Applications', 'Applications', 'carousel', 41, 43),
    section('14', 'Logo System', 'Guidelines', 'carousel', 44, 49),
  ],
}
