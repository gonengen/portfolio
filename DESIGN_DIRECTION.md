# Portfolio Redesign — Creative Direction

## Vision

Quiet Confidence.

A refined, mature, thoughtful portfolio for a Senior Product Designer. The work should be the most interesting thing on the page.

## Audience

Design leaders, Heads of Product, hiring managers, founders, and potential clients.

These are people, not applicant tracking systems. Write and design for human understanding.

## Visual Principles

- Understated rather than bold or loud.
- Refined typography, generous but intentional whitespace, and precise alignment.
- Restrained neutral colors that let product screenshots stand out.
- Avoid oversized typography, excessive decoration, aggressive contrast, and unnecessary visual effects.
- Treat actual product screens as the primary visual assets.
- Prioritize composition, image quality, cropping, and presentation context.
- Every detail should feel intentional, including mobile layouts.

## Interaction & Delight

- Delight should be discovered, not announced.
- Use subtle, purposeful microinteractions.
- Favor natural easing and carefully considered timing.
- Every animation should support clarity, feedback, orientation, or personality.
- Avoid unnecessary scroll effects, excessive parallax, and animation for its own sake.
- Respect reduced-motion preferences.

## Content & Copywriting

- Write for humans, not ATS systems or SEO keyword stuffing.
- Use plain, conversational, confident English.
- Explain what the reader is looking at and why it matters.
- Prefer concrete observations and decisions over abstract design terminology.
- Avoid corporate buzzwords and inflated claims.
- Keep copy concise without sacrificing context.
- Show reasoning, tradeoffs, constraints, and outcomes.
- Never invent research findings, metrics, or business impact.
- Assume the reader is intelligent but unfamiliar with the product.

## Experience Principles

- Make the portfolio easy to scan without making it superficial.
- Let visitors understand each project's context quickly.
- Create a clear path from the problem to the design decisions and resulting experience.
- Give screenshots enough room to be examined.
- Use captions and annotations where they genuinely improve comprehension.
- Balance storytelling with the ability to jump directly to the work.

## Technical Direction

- Work code-first using React, Vite, and the existing repository.
- Figma is optional inspiration, not a source of truth.
- Preserve existing content and URLs unless changes are explicitly approved.
- Build responsive behavior intentionally.
- Maintain accessibility, performance, and semantic structure.
- Work only on `portfolio-redesign`.
- Never push to `main` or deploy to production without explicit authorization.

## Design Review Questions

Before approving a change, ask:

1. Does it make the work easier to understand?
2. Does it feel refined rather than decorated?
3. Is the interaction purposeful?
4. Does the copy sound like a thoughtful human explaining their work?
5. Would removing this element make the experience better?

## Editorial case studies

Use the shared editorial template with `layout: 'editorial'` and `editorialStyle: 'product'` for product design case studies. For branding case studies such as Antelope, use `editorialStyle: 'branding'`. Both use SharedEditorial.css for the header, typography, spacing, impact and project details. Branding chapters can lead with the visuals and use brief prose for context.

- Use a two-line headline with the project outcome on the second line. Both lines use the same type size and weight. Keep Raleway Dots for the project name. The header pairs the category and role with the shared Material Symbols face icon, aligned to the bottom of the name.
- Place the hero first, followed by the verified metrics, the article and project details. Supply the metrics through `openingMetrics`. On desktop, values use 96px Raleway Dots and captions use 20px. The columns share the available space equally and adapt on narrow screens.
- Use the existing editorial prose component. Desktop running text uses 24px with a maximum measure of 47rem. Chapter headings and labels, media captions, header metadata, metric labels and supporting text all use Plus Jakarta Sans Regular at 20px on desktop and 16px on mobile. Project details use the same sizes, with medium labels and light values.
- Use the prologue to establish the situation and the epilogue to explain the outcome and what the project taught you. Write in the first person and organize chapters around decisions. Group related decisions into a chapter and number the chapters between Prologue and Epilogue as Chapter 01, Chapter 02, and so on. Use one or two coherent paragraphs per prose block and aim for three to four rendered lines per paragraph at standard desktop widths. Keep emphasis within the prose through wording. Omit standalone highlights, pull quotes, decorative statements, inline bold, and bullet lists. Put relevant prose between independent media blocks.
- Use the shared 64px desktop spacing for major transitions, including the space on both sides of chapter dividers. Compact layouts use 32px. Keep paragraph gaps, media captions and gallery item gaps on their existing smaller scale.
- Reuse the gallery, comparison and video components. Preserve asset proportions, give media meaningful alt text and set `mediaCornerRadius: 16`. Cite only verified results and distinguish observed outcomes from causal claims.
