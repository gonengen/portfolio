// Final Antelope artwork. The six wide placeholders are intentional.

import artwork01 from '@assets/antelope/final/01-hero.png'
import artwork02 from '@assets/antelope/final/02-favicon-colorways.png'
import artwork03 from '@assets/antelope/final/03-browser-favicon.png'
import artwork04 from '@assets/antelope/final/04-statement-apparel.png'
import artwork05 from '@assets/antelope/final/05-logo-light.png'
import artwork06 from '@assets/antelope/final/06-team-apparel.png'
import artwork07 from '@assets/antelope/final/07-takeaway-cups.png'
import artwork08 from '@assets/antelope/final/08-web-design-screen-01.png'
import artwork09 from '@assets/antelope/final/09-web-design-screen-02.png'
import artwork10 from '@assets/antelope/final/10-web-design-screen-03.png'
import artwork11 from '@assets/antelope/final/11-web-design-screen-04.png'
import artwork12 from '@assets/antelope/final/12-web-design-screen-05.png'
import artwork13 from '@assets/antelope/final/13-color-applications-three-colors.png'
import artwork14 from '@assets/antelope/final/14-color-system.png'
import artwork15 from '@assets/antelope/final/15-icons-construction-01-outline.png'
import artwork16 from '@assets/antelope/final/16-icons-construction-01-lime.png'
import artwork17 from '@assets/antelope/final/17-icons-construction-02-outline.png'
import artwork18 from '@assets/antelope/final/18-icons-construction-02-lime.png'
import artwork19 from '@assets/antelope/final/19-outline-everyday-icons.png'
import artwork20 from '@assets/antelope/final/20-lime-accent-everyday-icons.png'
import artwork21 from '@assets/antelope/final/21-outline-09-16.png'
import artwork22 from '@assets/antelope/final/22-lime-accent-09-16.png'
import artwork23 from '@assets/antelope/final/23-social-post-stack.json?url'
import artwork24 from '@assets/antelope/final/24-social-story-four-shapes.json?url'
import artwork25 from '@assets/antelope/final/25-social-story-conversation-pattern.json?url'
import artwork27 from '@assets/antelope/final/27-sticker-collection.png'
import artwork28 from '@assets/antelope/final/28-sticker-collection-symbols.png'
import artwork29 from '@assets/antelope/final/29-sticker-collection-messages.png'
import artwork30 from '@assets/antelope/final/30-typeface.json?url'
import artwork31 from '@assets/antelope/final/31-weights.json?url'
import artwork32 from '@assets/antelope/final/32-letterforms.json?url'
import artwork33 from '@assets/antelope/final/33-details.json?url'
import artwork34 from '@assets/antelope/final/34-typography-social-posts.png'
import artwork35 from '@assets/antelope/final/35-typography-stories.png'
import artwork36 from '@assets/antelope/final/36-typography-web-hierarchy.png'
import artwork37 from '@assets/antelope/final/37-sculptural-mouse-pad.png'
import artwork38 from '@assets/antelope/final/38-embroidered-cap.png'
import artwork39 from '@assets/antelope/final/39-patterned-socks.png'
import artwork40 from '@assets/antelope/final/40-tote-bag.png'
import artwork41 from '@assets/antelope/final/41-mini-fridge.png'
import artwork42 from '@assets/antelope/final/42-branded-ice-cream.png'
import artwork43 from '@assets/antelope/final/43-happy-hour.png'
import artwork44 from '@assets/antelope/final/44-logo-clear-space.png'
import artwork45 from '@assets/antelope/final/45-symbol-clear-space.png'
import artwork46 from '@assets/antelope/final/46-logo-construction.png'
import artwork47 from '@assets/antelope/final/47-symbol-construction.png'
import artwork48 from '@assets/antelope/final/48-logo-signature.png'
import artwork49 from '@assets/antelope/final/49-logo-size-study.png'

const square = '1 / 1'
const wide = '1792 / 1120'

// Prefer the corrected GIF when supplied, without changing the other animations.
const shapeMorphSources = import.meta.glob(
  '../../assets/antelope/final/26-social-story-shape-morph.{gif,json,png,mp4,webm}',
  { eager: true, query: '?url', import: 'default' },
)
const formatTypes = { gif: 'image', json: 'lottie', png: 'image', mp4: 'video', webm: 'video' }
const shapeMorphFile = ['gif', 'json', 'png', 'mp4', 'webm']
  .map((format) => `26-social-story-shape-morph.${format}`)
  .find((filename) => shapeMorphSources[`../../assets/antelope/final/${filename}`])
const shapeMorph = {
  id: '26-social-story-shape-morph',
  canonical: shapeMorphFile,
  src: shapeMorphSources[`../../assets/antelope/final/${shapeMorphFile}`],
  type: formatTypes[shapeMorphFile?.split('.').at(-1)],
  aspectRatio: square,
  alt: 'Animated Antelope social story with morphing brand shapes',
}

export const antelopeMedia = {
  1: { id: '01-hero', canonical: '01-hero.png', src: artwork01, type: 'image', aspectRatio: wide, alt: "Antelope hero artwork placeholder", placeholder: true },
  2: { id: '02-favicon-colorways', canonical: '02-favicon-colorways.png', src: artwork02, type: 'image', aspectRatio: square, alt: "Antelope favicon shown in different brand color combinations" },
  3: { id: '03-browser-favicon', canonical: '03-browser-favicon.png', src: artwork03, type: 'image', aspectRatio: square, alt: "Antelope favicon shown in a browser tab" },
  4: { id: '04-statement-apparel', canonical: '04-statement-apparel.png', src: artwork04, type: 'image', aspectRatio: square, alt: "Antelope graphic applied to statement apparel" },
  5: { id: '05-logo-light', canonical: '05-logo-light.png', src: artwork05, type: 'image', aspectRatio: square, alt: "Light Antelope logo application" },
  6: { id: '06-team-apparel', canonical: '06-team-apparel.png', src: artwork06, type: 'image', aspectRatio: square, alt: "Antelope team apparel with branded graphics" },
  7: { id: '07-takeaway-cups', canonical: '07-takeaway-cups.png', src: artwork07, type: 'image', aspectRatio: square, alt: "Antelope takeaway cups with branded graphics" },
  8: { id: '08-web-design-screen-01', canonical: '08-web-design-screen-01.png', src: artwork08, type: 'image', aspectRatio: wide, alt: "Antelope web design screen 1 placeholder", placeholder: true },
  9: { id: '09-web-design-screen-02', canonical: '09-web-design-screen-02.png', src: artwork09, type: 'image', aspectRatio: wide, alt: "Antelope web design screen 2 placeholder", placeholder: true },
  10: { id: '10-web-design-screen-03', canonical: '10-web-design-screen-03.png', src: artwork10, type: 'image', aspectRatio: wide, alt: "Antelope web design screen 3 placeholder", placeholder: true },
  11: { id: '11-web-design-screen-04', canonical: '11-web-design-screen-04.png', src: artwork11, type: 'image', aspectRatio: wide, alt: "Antelope web design screen 4 placeholder", placeholder: true },
  12: { id: '12-web-design-screen-05', canonical: '12-web-design-screen-05.png', src: artwork12, type: 'image', aspectRatio: wide, alt: "Antelope web design screen 5 placeholder", placeholder: true },
  13: { id: '13-color-applications-three-colors', canonical: '13-color-applications-three-colors.png', src: artwork13, type: 'image', aspectRatio: square, alt: "Antelope identity applied in three brand colors" },
  14: { id: '14-color-system', canonical: '14-color-system.png', src: artwork14, type: 'image', aspectRatio: square, alt: "Antelope brand color system" },
  15: { id: '15-icons-construction-01-outline', canonical: '15-icons-construction-01-outline.png', src: artwork15, type: 'image', aspectRatio: square, alt: "Antelope icons construction 01 outline" },
  16: { id: '16-icons-construction-01-lime', canonical: '16-icons-construction-01-lime.png', src: artwork16, type: 'image', aspectRatio: square, alt: "Antelope icons construction 01 lime" },
  17: { id: '17-icons-construction-02-outline', canonical: '17-icons-construction-02-outline.png', src: artwork17, type: 'image', aspectRatio: square, alt: "Antelope icons construction 02 outline" },
  18: { id: '18-icons-construction-02-lime', canonical: '18-icons-construction-02-lime.png', src: artwork18, type: 'image', aspectRatio: square, alt: "Antelope icons construction 02 lime" },
  19: { id: '19-outline-everyday-icons', canonical: '19-outline-everyday-icons.png', src: artwork19, type: 'image', aspectRatio: square, alt: "Antelope outline everyday icons" },
  20: { id: '20-lime-accent-everyday-icons', canonical: '20-lime-accent-everyday-icons.png', src: artwork20, type: 'image', aspectRatio: square, alt: "Antelope lime accent everyday icons" },
  21: { id: '21-outline-09-16', canonical: '21-outline-09-16.png', src: artwork21, type: 'image', aspectRatio: square, alt: "Antelope outline 09 16" },
  22: { id: '22-lime-accent-09-16', canonical: '22-lime-accent-09-16.png', src: artwork22, type: 'image', aspectRatio: square, alt: "Antelope lime accent 09 16" },
  23: { id: '23-social-post-stack', canonical: '23-social-post-stack.json', src: artwork23, type: 'lottie', aspectRatio: square, alt: "Stack of animated Antelope social posts" },
  24: { id: '24-social-story-four-shapes', canonical: '24-social-story-four-shapes.json', src: artwork24, type: 'lottie', aspectRatio: square, alt: "Animated social story with four Antelope shapes" },
  25: { id: '25-social-story-conversation-pattern', canonical: '25-social-story-conversation-pattern.json', src: artwork25, type: 'lottie', aspectRatio: square, alt: "Animated social story with a conversation-inspired pattern" },
  26: shapeMorph,
  27: { id: '27-sticker-collection', canonical: '27-sticker-collection.png', src: artwork27, type: 'image', aspectRatio: square, alt: "Antelope sticker collection in use" },
  28: { id: '28-sticker-collection-symbols', canonical: '28-sticker-collection-symbols.png', src: artwork28, type: 'image', aspectRatio: square, alt: "Antelope sticker collection featuring brand symbols" },
  29: { id: '29-sticker-collection-messages', canonical: '29-sticker-collection-messages.png', src: artwork29, type: 'image', aspectRatio: square, alt: "Antelope sticker collection featuring messages" },
  30: { id: '30-typeface', canonical: '30-typeface.json', src: artwork30, type: 'lottie', aspectRatio: square, alt: "Animated showcase of the Funnel Display typeface" },
  31: { id: '31-weights', canonical: '31-weights.json', src: artwork31, type: 'lottie', aspectRatio: square, alt: "Animated comparison of Funnel Display font weights" },
  32: { id: '32-letterforms', canonical: '32-letterforms.json', src: artwork32, type: 'lottie', aspectRatio: square, alt: "Animated study of Funnel Display letterforms" },
  33: { id: '33-details', canonical: '33-details.json', src: artwork33, type: 'lottie', aspectRatio: square, alt: "Animated study of Funnel Display details" },
  34: { id: '34-typography-social-posts', canonical: '34-typography-social-posts.png', src: artwork34, type: 'image', aspectRatio: square, alt: "Antelope typography social posts" },
  35: { id: '35-typography-stories', canonical: '35-typography-stories.png', src: artwork35, type: 'image', aspectRatio: square, alt: "Antelope typography stories" },
  36: { id: '36-typography-web-hierarchy', canonical: '36-typography-web-hierarchy.png', src: artwork36, type: 'image', aspectRatio: square, alt: "Antelope typography web hierarchy" },
  37: { id: '37-sculptural-mouse-pad', canonical: '37-sculptural-mouse-pad.png', src: artwork37, type: 'image', aspectRatio: square, alt: "Sculptural Antelope mouse pad" },
  38: { id: '38-embroidered-cap', canonical: '38-embroidered-cap.png', src: artwork38, type: 'image', aspectRatio: square, alt: "Embroidered Antelope cap" },
  39: { id: '39-patterned-socks', canonical: '39-patterned-socks.png', src: artwork39, type: 'image', aspectRatio: square, alt: "Patterned Antelope socks" },
  40: { id: '40-tote-bag', canonical: '40-tote-bag.png', src: artwork40, type: 'image', aspectRatio: square, alt: "Antelope tote bag" },
  41: { id: '41-mini-fridge', canonical: '41-mini-fridge.png', src: artwork41, type: 'image', aspectRatio: square, alt: "Antelope branded mini fridge" },
  42: { id: '42-branded-ice-cream', canonical: '42-branded-ice-cream.png', src: artwork42, type: 'image', aspectRatio: square, alt: "Antelope branded ice cream" },
  43: { id: '43-happy-hour', canonical: '43-happy-hour.png', src: artwork43, type: 'image', aspectRatio: square, alt: "Antelope happy hour brand application" },
  44: { id: '44-logo-clear-space', canonical: '44-logo-clear-space.png', src: artwork44, type: 'image', aspectRatio: square, alt: "Antelope logo clear space" },
  45: { id: '45-symbol-clear-space', canonical: '45-symbol-clear-space.png', src: artwork45, type: 'image', aspectRatio: square, alt: "Antelope symbol clear space" },
  46: { id: '46-logo-construction', canonical: '46-logo-construction.png', src: artwork46, type: 'image', aspectRatio: square, alt: "Antelope logo construction" },
  47: { id: '47-symbol-construction', canonical: '47-symbol-construction.png', src: artwork47, type: 'image', aspectRatio: square, alt: "Antelope symbol construction" },
  48: { id: '48-logo-signature', canonical: '48-logo-signature.png', src: artwork48, type: 'image', aspectRatio: square, alt: "Antelope logo signature" },
  49: { id: '49-logo-size-study', canonical: '49-logo-size-study.png', src: artwork49, type: 'image', aspectRatio: square, alt: "Antelope logo size study" },
}
