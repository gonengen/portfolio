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
  contents: [
    ['Overview', 'prologue'],
    ['Commerce', 'premise'],
    ['Confidence', 'turning-point', 'confidence'],
    ['Tradeoff', 'dilemma', 'resolution'],
    ['Redemption', 'responsibility'],
    ['Impact', 'epilogue'],
  ],
  scrollTriggeredContents: true,
  smoothContents: true,
  sections: [
    chapter("prologue", "Overview", "Prologue", [
      editorialHeadline("Easy's discounts came with a problem: customers couldn't be sure businesses would honor them."),
      prose(["Businesses could publish discounts indefinitely, leaving customers unsure whether offers were still valid. Business owners reported low coupon usage to Customer Success, but offline redemption made those reports difficult to verify. I led the design of Easy's first in-app coupon purchase experience to create a stronger commitment between customers and businesses."]),
      { type: 'gallery', caption: "Before vs. After. From informal discounts to in-app purchases.", mode: 'carousel', assets: [
        video("easy-discovery-gallery-01-coupon-card-before-after-motion", "The coupon card before and after adding in-app purchases", "1 / 1"),
        image("easy-discovery-gallery-02-business-profile-before-png", "Business profile with the original offline discount", "1 / 1"),
        image("easy-discovery-gallery-03-business-profile-after-png", "Redesigned business profile with purchasable coupons", "1 / 1"),
        image("easy-discovery-gallery-04-offline-discount-png", "Original offline discount", "1 / 1"),
        image("easy-discovery-gallery-05-purchasable-coupon-png", "Coupon available for in-app purchase", "1 / 1"),
      ] },
    ]),
    chapter("premise", "Premise", "Chapter 01", [
      editorialHeadline("In-app purchases created a commitment on both sides."),
      prose(["Together with Product, Customer Success, and Engineering, I designed the journey from offer discovery to payment, verification, coupon delivery, redemption, and support. It also made the digital purchase journey measurable for the first time."]),
      { type: 'gallery', caption: "Coupon selection, offer details, and purchase confirmation.", mode: 'grid', assets: [
        productGridVideo("easy-product-grid-01-coupon-selection-png", "Coupon selection"),
        productGridVideo("easy-product-grid-02-offer-details-png", "Offer details and purchase terms"),
        productGridVideo("easy-product-grid-03-purchase-confirmation-support-png", "Purchase confirmation and customer support"),
        productGridVideo("easy-product-grid-04-social-proof-scarcity-png", "Offer popularity and availability"),
      ] },
    ]),
    chapter("turning-point", "Turning Point", "Chapter 02", [
      editorialHeadline("Usability testing revealed what customers needed before paying."),
      prose(["My initial proposal focused on a shorter checkout journey. During usability sessions with 15 users, customers wanted to understand what was included, how long the offer was valid, and what would happen after payment."]),
      { type: 'gallery', caption: "Before vs. After. Adding offer details before checkout.", mode: 'grid', assets: [
        image("easy-confidence-grid-01-direct-checkout-flow-png", "Direct-to-checkout flow", "9 / 11"),
        image("easy-confidence-grid-02-offer-details-flow-png", "Purchase flow with an offer details step", "9 / 11"),
      ] },
    ]),
    chapter("confidence", "Confidence", "Chapter 03", [
      editorialHeadline("Customers needed to know exactly what they were buying."),
      prose(["I introduced a dedicated offer details step with pricing, availability, terms, and frequently asked questions. Popularity and remaining availability provided additional context for the purchase decision."]),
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
      editorialHeadline("I chose 6% adoption over 8% to prioritize reliable delivery."),
      prose(["Customers' existing contact details had not been verified. Verification after payment achieved 8% adoption, compared with 6% before payment. I chose earlier verification to reduce the risk of customers paying for coupons they might not receive."]),
      { type: 'gallery', caption: "8% vs. 6%. Earlier verification prioritized reliable coupon delivery.", mode: 'grid', assets: [
        image("easy-verification-grid-01-after-checkout-8-percent-png", "Verification after checkout, 8% adoption, not selected", "9 / 11"),
        image("easy-verification-grid-02-before-checkout-6-percent-png", "Verification before checkout, 6% adoption, selected", "9 / 11"),
      ] },
    ]),
    chapter("resolution", "Resolution", "Chapter 05", [
      editorialHeadline("Contact verification stayed connected to the purchase."),
      prose(["The selected business and coupon remained visible throughout phone or email verification, preserving the context of the purchase."]),
      { type: 'gallery', caption: "Contact verification within the purchase context.", mode: 'carousel',
        assets: [
          image("easy-verification-scroll-01-coupon-selection-png", "Coupon selection before verification", "9 / 13"),
          image("easy-verification-scroll-02-offer-details-png", "Offer details before verification", "9 / 13"),
          video("easy-verification-scroll-03-contact-details-motion", "Entering contact details before checkout", "9 / 13"),
          video("easy-verification-scroll-04-otp-confirmation-motion", "Entering and confirming a verification code", "9 / 13"),
        ],
      },
    ]),
    chapter("responsibility", "Responsibility", "Chapter 06", [
      editorialHeadline("The purchase experience continued beyond checkout."),
      prose(["Customers needed to redeem their coupons at physical businesses. I designed QR and manual redemption options, with customer support accessible when something went wrong."]),
      { type: 'gallery', caption: "Coupon redemption and post-purchase support.", mode: 'grid', assets: [
        image("easy-responsibility-grid-01-coupon-redemption", "Coupon redemption screen with redemption code", "1 / 1"),
        image("easy-responsibility-grid-02-customer-support", "Customer support options for a purchased coupon", "1 / 1"),
      ] },
    ]),
    chapter("epilogue", "Beyond the transaction", "Epilogue", [
      highlight("An overlooked discount feature became a measurable commerce experience."),
      prose(["In month one, 6% of active users bought a coupon and about 75% of purchased coupons were redeemed. We recorded 5,400 claims in a quarter and onboarded 850 businesses.", "I left before we could assess long-term redemption or how earlier verification affected retention."]),
    ]),
  ],
  metadata: [
    { label: 'Role', value: 'Product Design Lead' },
    { label: 'Period', value: 'Q4 2023 – Q1 2024' },
    { label: 'Collaborators', value: 'Product Management, Customer Success, developers, and business owners' },
  ],
}
