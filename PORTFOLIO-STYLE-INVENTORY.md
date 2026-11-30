# Existing portfolio style inventory

Audited on `portfolio-case-studies` before the V3 gallery changes. Sizes below assume the default 16 px root. “Normal tracking” means the component does not set letter spacing.

## Typography

The body defaults to `--font-sans` (Plus Jakarta Sans → system-ui → sans-serif). `--font-display` is Sora, used by `components/layout/Header.jsx`; the active oversized display treatment uses Plus Jakarta Sans via `.text-display`. Both site families are requested through `index.html`. The browser can synthesize or choose the closest available weight if the requested Google Fonts weights do not include the exact CSS weight. Noto Serif 300 and Funnel Display 300–800 are self-hosted in the editorial case-study stylesheet. Funnel Display is used by the supplied Antelope animation text, not the portfolio UI.

| Existing selector or class | Family | Size | Weight | Line height | Tracking | Usage and responsive behavior |
| --- | --- | --- | --- | --- | --- | --- |
| `body` | Plus Jakarta Sans | 16 px | 400 | 1.5 | Normal | Shared base for navigation and body text |
| `.text-display` | Plus Jakarta Sans | Inherited | 200 | Inherited | Inherited | Shared display family and weight. Size comes from the paired utility or component |
| `.text-display-oversized` with `.text-display` | Plus Jakarta Sans | 128 px desktop, 72 px below lg, 48 px below md | 200 | 1 | −2.56 px | Antelope title and shared Footer wordmark |
| `.text-display-s` | Plus Jakarta Sans | 48 px desktop, 36 px below lg, 30 px below md | 200 | 1.6 | Normal | Metric suffix |
| `ImpactSection` metric value utilities | Plus Jakarta Sans | 128 px desktop, 72 px below lg, 60 px below md | 200 | 1 | −2.56 px | Metric value. Component-local size overrides |
| `h1` in `index.css` | Plus Jakarta Sans | 40 px, 64 px from md | 600 | 1.2 | −0.02em | Default heading for legacy case-study heroes and `PageHero` |
| `EditorialCaseStudy` header `text-xl sm:text-2xl font-normal leading-tight` | Plus Jakarta Sans | 20 px, 24 px from sm | 400 | 1.25 | Normal | Antelope case-study headline |
| `EditorialSection` `font-sans text-base font-medium` | Plus Jakarta Sans | 16 px | 500 | 1.5 | Normal, tabular numerals for section number | Antelope section headings |
| `.editorial-prose` | Noto Serif → Georgia → serif | 17 px | 300 | 1.65 | Normal | Antelope section descriptions, 60ch maximum |
| Editorial header and optional figure caption `text-sm` | Plus Jakarta Sans | 14 px | 400 | 20 px | Normal | Antelope category and optional live media captions |
| `text-2xl font-light leading-[1.6]` | Plus Jakarta Sans | 24 px | 300 | 1.6 | Normal | Legacy hero context, body, captions, metadata, and metric labels |
| `MediaSection` compact caption utilities | Plus Jakarta Sans | 20 px, 16 px below md | 300 | 1.6 | Normal | Robonote media captions |
| `text-2xl font-semibold leading-[1.44] tracking-[0.24px]` | Plus Jakarta Sans | 24 px, 20 px below md in compact components | 600 | 1.44 | +0.24 px | Legacy story highlights, principles, and BRØD paragraphs |
| `text-2xl font-medium leading-[1.44] tracking-[0.24px]` | Plus Jakarta Sans | 24 px | 500 | 1.44 | +0.24 px | Accordion titles, related studies, Stash, BRØD |
| `AboutInsightCard` paragraph and spans | Plus Jakarta Sans | 24 px | 300 lead, 500 emphasis | 1.44 | +0.24 px | About insight cards |
| `DesignPrinciplesSection` card heading | Plus Jakarta Sans | 20 px, 24 px from md | 600 | 1.44 | +0.24 px | Legacy principle titles |
| `InteractiveGallery` tab utilities | Plus Jakarta Sans | 14 px, 16 px from md | 500 | 1 | Normal | Legacy case-study gallery controls |
| `Button` base utilities | Plus Jakarta Sans | 16 px | 600 | 1 | Normal | Legacy buttons, uppercase |
| `components/layout/Header.jsx` `font-display text-xl tracking-tight` | Sora | 20 px | 400 | 28 px | −0.025em | Layout header wordmark |
| `.v4-hero h1` | Georgia → Times New Roman → serif | `clamp(3.2rem, 1.5rem + 6.1vw, 7rem)`, `clamp(2.65rem, 10.5vw, 3.2rem)` at ≤30rem | 400 | .98 | −.065em | Homepage hero |
| `.v4-section h2` | Georgia → Times New Roman → serif | `clamp(2.75rem, 5.5vw, 5.5rem)` | 400 | 1 | −.065em | Homepage section headings |
| `.v4-capabilities-section h2`, `.v4-how-i-work h2` | Georgia → Times New Roman → serif | `clamp(2rem, 3.8vw, 3.75rem)`, `clamp(1.75rem, 3vw, 3rem)` | 400 | 1 | −.065em | Reduced homepage section heading scales |
| `.v4-project h3` / `.v4-project-headline` | Plus Jakarta Sans | `clamp(1rem, 1.5vw, 1.375rem)` / `clamp(1.125rem, 1.65vw, 1.5rem)`; last row both 17 px | 700 / 600 | 1.3 / 1.2 | −.035em | Selected Work project labels and editorial subtitles |
| `.v4-eyebrow`, `.v4-category` | Plus Jakarta Sans | 13 px | 400 | 1.5 | Normal | Homepage hero eyebrow and project categories |
| `.v4-wordmark` | Plus Jakarta Sans | 13 px | 750 | Inherited | +.065em | Homepage navigation and footer wordmark |
| `.v4-nav`, `.v4-footer-line` | Plus Jakarta Sans | 14 px | 400 | Inherited | Normal | Homepage navigation and footer |
| `.v4-fan-card h3`, `.v4-fan-number` | Plus Jakarta Sans | `clamp(.875rem, 1.6vw, 1.05rem)` / 10 px | 600 / 400 | 1.2 / inherited | Normal | Capabilities title and tabular numeral |
| `.v4-work-steps li`, `.v4-work-step-caption` | Plus Jakarta Sans | 16 px / 13 px | 400 / 600 | 1.55 | Normal / +.04em | How I Work description and uppercase stage labels |
| `.v4-media-slot` | Plus Jakarta Sans | 13 px | 400 | 1.4 | Normal | Homepage media placeholder |

Class combinations with component names above are local treatments. The site has no global H2–H6 or caption typography declarations. Several legacy components share the same utility combinations directly.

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
