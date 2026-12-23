# Existing portfolio style inventory

This guide defines the current Portfolio V4 typography. The layout and visual inventories below include historical audit notes.

## Typography

Use the five styles in [src/typography.css](src/typography.css). The size tokens switch at 768px and 1024px. H1 uses −0.02em letter spacing. The other four styles use normal letter spacing.

| Style | Font family | Weight | Desktop ≥1024px | Tablet 768–1023px | Mobile <768px | Line height | Usage |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Display · `.type-display` | Raleway Dots | 400 | 96px | 72px | 48px | 100% | Project names, impact values, oversized wordmarks |
| H1 · `.type-h1` and default `h1` | Plus Jakarta Sans | 600 | 56px | 48px | 40px | 120% | Main page and case study headlines |
| Body · `.type-body` | Noto Serif | 300 | 24px | 22px | 18px | 160% | Running editorial and personal narrative |
| Body Quote · `.type-body-quote` | Noto Serif | 500 italic | 24px | 22px | 18px | 160% | Genuine quotations and intentionally emphasized editorial statements |
| Caption · `.type-caption` and the inherited site default | Plus Jakarta Sans | 400 | 20px | 18px | 16px | 120% | Supporting headings, metadata, captions, links, controls, and placeholders |
| Media Caption · `.type-media-caption` | Noto Serif | 500 italic | 20px | 18px | 16px | 120% | Editorial media and shared gallery captions |

Choose the semantic HTML element independently of the visual style. Apply `.type-caption` to supporting text inside Body or Display. Use an available semantic Caption weight when needed and inherit its size, family, and line height. Keep Body Quote tied to the Body size token and line height.

The UI fonts live in [assets/fonts](assets/fonts) with their OFL licenses. Noto Serif Medium Italic is a dedicated face. The hexadecimal theme switch uses the same Caption style as the header navigation. Funnel Display remains available for Antelope animation artwork.

## Layout and spacing

| Existing definition | Value and usage |
| --- | --- |
| `.page-shell` in `PageShell` and `CaseStudyPage` | 1440 px maximum, centered. Shared horizontal/vertical padding is 80/40 px, both 24 px below lg |
| Legacy reading and media widths | 960 px maximum for `PageHero`, text sections, captions, and related cases. `MediaSection` also uses a local 528 px split-media cap from md |
| `--spacing-section` / `--spacing-stack` | 96 px between major sections / 64 px between editorial sections and before related studies |
| `--spacing-element-x` / `--spacing-element-y` | 32 px horizontal text-column gap / 24 px editorial section and title padding |
| `--spacing-tight-x` / `--spacing-inner` | 16 px square media gutter and prose paragraph gap / 8 px compact gap |
| Editorial text and grid | Text stacks below md, then uses a 1:2 grid. Media stacks below sm, then uses two equal columns. Square tiles and the 8:5 hero are manifest-driven |
| Homepage wrappers | `.v4-wrap` caps at 1440 px with local gutter `clamp(20px, 5vw, 76px)`. Local `--v4-section-gap` is `clamp(64px, 8.5vw, 132px)` |
| Breakpoints | Tailwind defaults sm 40rem, md 48rem, lg 64rem, xl 80rem, 2xl 96rem. Homepage custom rules also use 30rem and 42rem, and Selected Work/Capabilities use 62rem with pointer conditions |

## Visual tokens

| Existing definition | Light | Dark |
| --- | --- | --- |
| `--theme-surface` | `#f8f6f1` | `#292929` |
| `--theme-container` | `#ffffff` | `#1a1a1a` |
| `--theme-container-hover` | `#f0eeea` | `#2e2e2e` |
| `--theme-content-main` | `#292929` | `#f8f6f1` |
| `--theme-content-secondary` | `#9f9fa8` | `#7a7a85` |
| `--color-surface-primary` | `#FCFBF8` | Theme surface |
| `.editorial-divider` | 1 px, main content color mixed at 18% over transparent | Editorial pages force the light theme |
| `.v4-home` rules and muted text | Rule is 23% ink mixed with surface. Muted text is 75% ink mixed with surface | Same formulas with dark values |
| Legacy borders | Shared Footer uses secondary color. Related-case divider uses secondary at 30%, cards and principle borders at 25% | Same utilities with dark values |
| Radius | Shared `--radius-lg` is 16 px and `--radius-xl` is 32 px. Antelope artwork has square corners. Homepage media and capability cards use a local 6 px radius | Same values |

The homepage’s media backdrops and the legacy gallery’s modal colors are component-local values. Antelope’s brand palette exists in the artwork and is not a portfolio UI palette.

## Editorial conventions for case studies

Product design case studies may pair a descriptive chapter title with a literary label in the shared two-sided chapter header. Choose labels that reflect the project’s actual progression. Keep initial assumptions, research findings, competing objectives, and unresolved questions visible in the narrative. Distinguish reported feedback from measured outcomes.

Use the shared `EditorialHighlight` and Body Quote style at the editorial reading width for standalone insights, consequential decisions, trade-offs, and outcomes. Give each highlight a distinct purpose. Use the shared spacing tokens and generally keep prose blocks to one or two paragraphs.

Branding case studies lead with the work. Keep descriptive section titles and the conventional Prologue, numbered chapters, and Epilogue labels. Use brief supporting copy. Editorial highlights are optional.


## Interaction colors

The source palette in `src/index.css` defines Blue `#4492FF`, Green `#79DF46`, Red `#EB614C`, Lilac `#EB9BFF`, and Espresso `#33251F`. The interactive text variants mix the four active colors with the current theme’s foreground to improve contrast against the page surface. Espresso is reserved for future use.
