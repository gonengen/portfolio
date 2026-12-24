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
const highlight = (text) => ({ type: 'highlight', text })
const editorialHeadline = (text) => ({ ...highlight(text), heading: true })

export const easyData = {
  layout: 'editorial',
  name: 'Easy',
  title: "How I turned an overlooked feature into an in-app commerce experience with 6% user adoption.",
  category: 'Consumer App',
  editorialStyle: 'product',
  role: 'Product Design Lead',
  mediaCornerRadius: 16,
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
      editorialHeadline("I turned an unreliable discount feature into a measurable commerce experience by prioritizing customer confidence over a shorter checkout."),
      prose([
        "Easy's coupons lacked a reliable commitment between customers and businesses. I led the design of a new purchase experience, introducing payments, verification, redemption, and support.",
        "Along the way, I learned that removing friction wasn't always the right way to help customers complete a purchase.",
      ]),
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
    chapter("prologue", "Prologue", "Ch. 00", [
      editorialHeadline("I identified a trust problem in Easy's coupon feature: neither customers nor businesses had a reliable commitment to the offer."),
      prose(["Businesses could publish discounts indefinitely, leaving customers unsure whether an offer was still valid or would be honored. Business owners reported low coupon usage to Customer Success, but offline redemption meant we couldn't verify those reports."]),
      { type: 'gallery', caption: "Before vs. After. From an informal discount to an offer customers could purchase directly through Easy.", mode: 'carousel', assets: [
        video("easy-discovery-gallery-01-coupon-card-before-after-motion", "The coupon card before and after adding in-app purchases", "1 / 1"),
        image("easy-discovery-gallery-02-business-profile-before-png", "Business profile with the original offline discount", "1 / 1"),
        image("easy-discovery-gallery-03-business-profile-after-png", "Redesigned business profile with purchasable coupons", "1 / 1"),
        image("easy-discovery-gallery-04-offline-discount-png", "Original offline discount", "1 / 1"),
        image("easy-discovery-gallery-05-purchasable-coupon-png", "Coupon available for in-app purchase", "1 / 1"),
      ] },
    ]),
    chapter("premise", "Premise", "Ch. 01", [
      editorialHeadline("I led the design of Easy's first in-app coupon purchase experience to create a stronger commitment between customers and businesses."),
      prose(["Together with Product, Customer Success, and Engineering, I designed a journey covering payments, contact verification, coupon delivery, redemption, and support. It also gave us a way to measure the digital purchase journey for the first time."]),
      { type: 'gallery', caption: "A complete commerce experience, from discovering an offer to receiving and redeeming a purchased coupon.", mode: 'grid', assets: [
        productGridVideo("easy-product-grid-01-coupon-selection-png", "Coupon selection"),
        productGridVideo("easy-product-grid-02-offer-details-png", "Offer details and purchase terms"),
        productGridVideo("easy-product-grid-03-purchase-confirmation-support-png", "Purchase confirmation and customer support"),
        productGridVideo("easy-product-grid-04-social-proof-scarcity-png", "Offer popularity and availability"),
      ] },
    ]),
    chapter("turning-point", "Turning Point", "Ch. 02", [
      editorialHeadline("Usability testing taught me that customers needed more information to feel confident about paying, not fewer steps."),
      prose(["My initial proposal focused on getting customers to checkout as quickly as possible. During usability sessions with 15 users, I discovered that customers wanted to understand what was included, how long the offer was valid, and what would happen after payment."]),
      { type: 'gallery', caption: "Before vs. After. A shorter checkout journey versus a journey that gives customers more information before payment.", mode: 'grid', assets: [
        image("easy-confidence-grid-01-direct-checkout-flow-png", "Direct-to-checkout flow", "9 / 11"),
        image("easy-confidence-grid-02-offer-details-flow-png", "Purchase flow with an offer details step", "9 / 11"),
      ] },
    ]),
    chapter("confidence", "Confidence", "Ch. 03", [
      editorialHeadline("I added a dedicated offer details step to help customers understand exactly what they were paying for."),
      prose(["I made the offer's contents, price, availability, terms, and frequently asked questions easier to find. Popularity and remaining availability provided additional context for the purchase decision."]),
      { type: 'gallery', caption: "The revised purchase journey gives customers the information they need before asking them to pay.", mode: 'carousel',
        assets: [
          image("easy-confidence-scroll-01-coupon-selection-png", "Coupon selection", "9 / 13"),
          video("easy-confidence-scroll-02-offer-details-motion", "Offer details scroll until the purchase button is enabled", "9 / 13"),
          image("easy-confidence-scroll-03-checkout-png", "Checkout screen", "9 / 13"),
          image("easy-confidence-scroll-04-purchase-confirmation-png", "Purchase confirmation", "9 / 13"),
        ],
      },
    ]),
    chapter("dilemma", "Dilemma", "Ch. 04", [
      editorialHeadline("We chose a purchase flow with lower adoption because reliable coupon delivery mattered more than immediate conversion."),
      prose(["Easy already had customers' phone numbers and email addresses, but they hadn't been verified. We compared two approaches: verification after payment reached 8% adoption, while verification before payment reached 6%. We chose earlier verification to reduce the risk of customers paying for coupons they might not receive."]),
      { type: 'gallery', caption: "8% vs. 6%. We accepted lower immediate adoption in favor of more reliable coupon delivery.", mode: 'grid', labels: ['After payment · 8% · Not selected', 'Before payment · 6% · Selected'], assets: [
        image("easy-verification-grid-01-after-checkout-8-percent-png", "Verification after checkout, 8% adoption, not selected", "9 / 11"),
        image("easy-verification-grid-02-before-checkout-6-percent-png", "Verification before checkout, 6% adoption, selected", "9 / 11"),
      ] },
    ]),
    chapter("resolution", "Resolution", "Ch. 05", [
      editorialHeadline("I designed verification around the purchase itself, keeping customers connected to the offer they had chosen."),
      prose(["I kept the business identity and coupon preview visible during contact verification, maintaining the context of the purchase while customers confirmed their phone number or email address."]),
      { type: 'gallery', caption: "Contact verification remains connected to the selected business and coupon throughout the purchase journey.", mode: 'carousel',
        assets: [
          image("easy-verification-scroll-01-coupon-selection-png", "Coupon selection before verification", "9 / 13"),
          image("easy-verification-scroll-02-offer-details-png", "Offer details before verification", "9 / 13"),
          video("easy-verification-scroll-03-contact-details-motion", "Entering contact details before checkout", "9 / 13"),
          video("easy-verification-scroll-04-otp-confirmation-motion", "Entering and confirming a verification code", "9 / 13"),
        ],
      },
    ]),
    chapter("responsibility", "Responsibility", "Ch. 06", [
      editorialHeadline("I extended the experience beyond checkout to make coupon redemption and customer support part of the product."),
      prose(["Customers needed a practical way to redeem their purchases at physical businesses. We supported QR codes and manual redemption codes, while giving customers a clear way to get help if something went wrong."]),
      { type: 'gallery', caption: "The purchase experience continues after payment, through redemption and access to customer support.", mode: 'stack', assets: [
        productGridVideo("easy-product-grid-03-purchase-confirmation-support-png", "Purchase confirmation and customer support"),
      ] },
    ]),
    chapter("epilogue", "Epilogue", "Ch. 07", [
      prose(["Within the first month, 6% of Easy's active users purchased a coupon, and approximately 75% of purchased coupons were redeemed. We recorded 5,400 coupon claims in a quarter and onboarded 850 businesses.", "I left Easy before we could evaluate longer-term redemption patterns or the effect of earlier verification on retention."]),
      highlight("I turned a feature we could barely measure into a commerce experience we could actively support and improve."),
    ]),
  ],
  metadata: [
    { label: 'Role', value: 'Product Design Lead' },
    { label: 'Period', value: 'Q4 2023 – Q1 2024' },
    { label: 'Collaborators', value: 'Product Management, Customer Success, developers, and business owners' },
  ],
}
