const files = import.meta.glob('../../assets/easy-coupons/*', {
  eager: true,
  import: 'default',
  query: '?url',
})

const url = (file) => files[`../../assets/easy-coupons/${file}`]
const image = (id, alt, aspectRatio) => ({ id, src: url(`${id}.png`), alt, aspectRatio })
const video = (id, alt, aspectRatio) => ({
  id,
  src: url(`${id}.webm`),
  poster: url(`${id}-poster.webp`),
  type: 'video',
  alt,
  aspectRatio,
  minimumVisibility: id.startsWith('easy-hero-') ? 0 : 0.6,
})
const productGridVideo = (id, alt) => ({
  ...video(id, alt, '1 / 1'),
  poster: url(`${id}.png`),
  minimumVisibility: 0,
})
const chapter = (anchor, heading, caption, blocks) => ({ anchor, heading, caption, blocks, chapter: true })
const prose = (paragraphs) => ({ type: 'prose', paragraphs })
const highlight = (text) => ({ type: 'highlight', size: 'feature', text })
const editorialHeadline = (text) => ({ ...highlight(text), heading: true })

export const easyData = {
  layout: 'editorial',
  name: 'Easy',
  title: "How I built in-app commerce with 6% adoption in one month.",
  category: 'Consumer App',
  editorialStyle: 'product',
  role: 'Product Design Lead',
  outlinedMetrics: true,
  openingMetrics: [
    { value: '6%', suffix: '', label: 'Feature adoption', detail: 'First month' },
    { value: '~75%', suffix: '', label: 'Coupon redemption', detail: 'First month' },
  ],
  hero: video("easy-hero-desktop-motion", "Easy Coupons desktop hero animation", "8 / 5"),
  mobileHero: video("easy-hero-mobile-motion", "Easy Coupons mobile hero animation", "1 / 1"),
  synopsis: {
    anchor: 'synopsis',
    heading: 'Synopsis',
    caption: 'Overview',
    blocks: [
      editorialHeadline("I turned unreliable discounts into measurable commerce."),
      prose(["I led the design of Easy's first in-app coupon purchase experience, from payment and verification through redemption and support. Testing fast checkout showed how much customers needed to know before paying."]),
    ],
  },
  contents: [
    ['Overview', 'synopsis'],
    ['Challenge', 'prologue'],
    ['Commerce', 'premise'],
    ['Confidence', 'turning-point', 'confidence'],
    ['Tradeoff', 'dilemma', 'resolution'],
    ['Redemption', 'responsibility'],
    ['Impact', 'epilogue'],
  ],
  scrollTriggeredContents: true,
  smoothContents: true,
  sections: [
    chapter("prologue", "A matter of trust", "Prologue", [
      editorialHeadline("Easy's coupon feature had a trust problem."),
      prose(["Businesses could leave discounts up indefinitely, so customers couldn't tell if an offer would be honored. Owners reported low usage to Customer Success, but offline redemption made it impossible to verify."]),
      { type: 'gallery', caption: "Before vs. After. Offline discounts and in-app purchases.", mode: 'carousel', assets: [
        video("easy-discovery-gallery-01-coupon-card-before-after-motion", "The coupon card before and after adding in-app purchases", "1 / 1"),
        image("easy-discovery-gallery-02-business-profile-before-png", "Business profile with the original offline discount", "1 / 1"),
        image("easy-discovery-gallery-03-business-profile-after-png", "Redesigned business profile with purchasable coupons", "1 / 1"),
        image("easy-discovery-gallery-04-offline-discount-png", "Original offline discount", "1 / 1"),
        image("easy-discovery-gallery-05-purchasable-coupon-png", "Coupon available for in-app purchase", "1 / 1"),
      ] },
    ]),
    chapter("premise", "Premise", "Chapter 01", [
      editorialHeadline("I brought coupon purchases into the app."),
      prose(["I worked with Product, Customer Success, and Engineering to make offers more reliable for both sides and measure the digital purchase journey for the first time."]),
      { type: 'gallery', caption: "Coupon selection, offer details, and purchase confirmation.", mode: 'grid', assets: [
        productGridVideo("easy-product-grid-01-coupon-selection-png", "Coupon selection"),
        productGridVideo("easy-product-grid-02-offer-details-png", "Offer details and purchase terms"),
        productGridVideo("easy-product-grid-03-purchase-confirmation-support-png", "Purchase confirmation and customer support"),
        productGridVideo("easy-product-grid-04-social-proof-scarcity-png", "Offer popularity and availability"),
      ] },
    ]),
    chapter("turning-point", "Turning Point", "Chapter 02", [
      editorialHeadline("Usability testing changed my approach to checkout."),
      prose(["My first flow went straight to checkout. In sessions with 15 users, customers asked what was included, when the offer expired, and what happened after payment."]),
      { type: 'gallery', caption: "Before vs. After. Adding offer details before checkout.", mode: 'grid', assets: [
        image("easy-confidence-grid-01-direct-checkout-flow-png", "Direct-to-checkout flow", "9 / 11"),
        image("easy-confidence-grid-02-offer-details-flow-png", "Purchase flow with an offer details step", "9 / 11"),
      ] },
    ]),
    chapter("confidence", "Confidence", "Chapter 03", [
      editorialHeadline("I made offer details part of the purchase journey."),
      prose(["The new step surfaced price, inclusions, terms, and FAQs. Popularity and remaining availability helped customers decide."]),
      { type: 'gallery', caption: "Offer details through payment and purchase confirmation.", mode: 'carousel',
        assets: [
          image("easy-confidence-scroll-01-coupon-selection-png", "Coupon selection", "9 / 13"),
          video("easy-confidence-scroll-02-offer-details-motion", "Offer details scroll until the purchase button is enabled", "9 / 13"),
          image("easy-confidence-scroll-03-checkout-png", "Checkout screen", "9 / 13"),
          image("easy-confidence-scroll-04-purchase-confirmation-png", "Purchase confirmation", "9 / 13"),
        ],
      },
    ]),
    chapter("dilemma", "Dilemma", "Chapter 04", [
      editorialHeadline("I prioritized reliable delivery over conversion."),
      prose(["Easy had phone numbers and emails on file, but they were unverified. Adoption was 8% with verification after payment and 6% before. I chose earlier verification to reduce missed deliveries."]),
      { type: 'gallery', caption: "Before vs. After. Adoption was 8% after payment, 6% before.", mode: 'grid', assets: [
        image("easy-verification-grid-01-after-checkout-8-percent-png", "Verification after checkout, 8% adoption, not selected", "9 / 11"),
        image("easy-verification-grid-02-before-checkout-6-percent-png", "Verification before checkout, 6% adoption, selected", "9 / 11"),
      ] },
    ]),
    chapter("resolution", "Resolution", "Chapter 05", [
      editorialHeadline("I kept verification connected to the purchase."),
      prose(["I kept the business name and coupon preview visible while customers confirmed their phone number or email."]),
      { type: 'gallery', caption: "Verification within the context of the purchase.", mode: 'carousel',
        assets: [
          image("easy-verification-scroll-01-coupon-selection-png", "Coupon selection before verification", "9 / 13"),
          image("easy-verification-scroll-02-offer-details-png", "Offer details before verification", "9 / 13"),
          video("easy-verification-scroll-03-contact-details-motion", "Entering contact details before checkout", "9 / 13"),
          video("easy-verification-scroll-04-otp-confirmation-motion", "Entering and confirming a verification code", "9 / 13"),
        ],
      },
    ]),
    chapter("responsibility", "Responsibility", "Chapter 06", [
      editorialHeadline("I designed redemption and support beyond checkout."),
      prose(["At the business, customers could redeem with a QR code or a manual code. We also gave them a clear way to get help."]),
      { type: 'gallery', caption: "Coupon redemption and post-purchase support.", mode: 'grid', assets: [
        image("easy-responsibility-grid-01-coupon-redemption", "Coupon redemption screen with redemption code", "1 / 1"),
        image("easy-responsibility-grid-02-customer-support", "Customer support options for a purchased coupon", "1 / 1"),
      ] },
    ]),
    chapter("epilogue", "Beyond the transaction", "Epilogue", [
      highlight("Commerce became something we could measure and improve."),
      prose(["In month one, 6% of active users bought a coupon and about 75% of purchased coupons were redeemed. We recorded 5,400 claims in a quarter and onboarded 850 businesses.", "I left before we could assess long-term redemption or how earlier verification affected retention."]),
    ]),
  ],
  metadata: [
    { label: 'Role', value: 'Product Design Lead' },
    { label: 'Period', value: 'Q4 2023 – Q1 2024' },
    { label: 'Collaborators', value: 'Product Management, Customer Success, developers, and business owners' },
  ],
}
