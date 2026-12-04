# Antelope asset mapping

The source of truth is the curated export in `assets/antelope/final/`. Artwork numbers identify supplied files; the mapped galleries determine reading order. The exact filenames and alt text are mapped in `src/data/antelopeMedia.js`; order and gallery types are in `src/data/antelope.js`.

| Section | Artwork | Layout |
| --- | --- | --- |
| Hero | 01 | Wide |
| Brand Identity | 02–03 | Two-column grid |
| Brand in Action | 04–07, 41–43 | Pinned on desktop; controlled carousel otherwise |
| Web Design | 08–12 | Wide vertical stack |
| Color System | 13–14 | Two-column grid |
| Iconography | 15–18 | Two-column grid |
| Iconography in Detail | 19–22 | Controlled carousel, two outline/lime pairs |
| Social Media | 23–26 | Two-column Lottie grid |
| Stickers | 27–29 | Controlled carousel |
| Typography | 30–33 | Two-column Lottie grid |
| Typography in Practice | 34–36 | Controlled carousel |
| Merchandise | 37–40 | Controlled carousel |
| Logo System | 44–49 | Controlled carousel |

- The export contains 41 PNGs and 8 Lottie JSON files, about 49.9 MB in total. The original bytes are preserved.
- The Hero and Web Design files deliberately display the supplied placeholders and use a 1792:1120 ratio. The five Web Design PNGs are byte-identical by design. Replace each of these six files in place when the finished artwork is ready. The rest of the collection has no identical files.
- The Lottie compositions are square. Image dependencies are embedded, and live text uses the locally hosted Funnel Display variable font.
- The old PNG, WebP, and standalone motion collections are superseded by this export.

- A corrected `26-social-story-shape-morph.gif` placed beside the existing JSON replaces it in the rendered gallery; until supplied the current asset is unchanged.
