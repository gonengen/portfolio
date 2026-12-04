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
    section('02', 'Brand Identity', 'Identity', 'grid', artworkRange(2, 3), [
      'Antelope brings calls, automation and customer relationships together for sales and retention teams. The identity builds on its existing mark, combining geometric forms, expressive photography and motion.',
    ]),
    section('03', 'Brand in Action', 'Applications', 'scroll', [4, 5, 6, 7, 41, 42, 43], [
      'Oversized graphics and everyday objects bring the identity into the workplace.',
    ]),
    section('04', 'Web Design', 'Digital', 'stack', artworkRange(8, 12)),
    section('05', 'Color System', 'Identity', 'grid', artworkRange(13, 14), [
      'Midnight navy provides depth, electric lime adds energy and white gives both room.',
    ]),
    section('06', 'Iconography', 'Identity', 'grid', artworkRange(15, 18), [
      'Simple geometry ties the outline and lime-accent icon sets to the wider identity.',
    ]),
    section('07', 'Iconography in Detail', 'Identity', 'carousel', artworkRange(19, 22)),
    section('08', 'Social Media', 'Motion', 'grid', artworkRange(23, 26), [
      'Modular forms translate the rhythm of sales conversations into motion.',
    ]),
    section('09', 'Stickers', 'Applications', 'carousel', artworkRange(27, 29)),
    section('10', 'Typography', 'Identity', 'grid', artworkRange(30, 33), [
      'Funnel Display balances geometric precision with human character.',
    ]),
    section('11', 'Typography in Practice', 'Applications', 'carousel', artworkRange(34, 36)),
    section('12', 'Merchandise', 'Applications', 'carousel', artworkRange(37, 40)),
    section('14', 'Logo System', 'Guidelines', 'carousel', artworkRange(44, 49)),
  ],
}
