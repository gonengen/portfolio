import { caseStudyTitles } from './caseStudyTitles'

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
const chapter = (id, heading, body, galleries) => ({
  id, heading, body, galleries, chapter: true, caption: id === "01" ? "Prologue" : id === "08" ? "Epilogue" : `Chapter 0${Number(id) - 1}`,
})

export const easyData = {
  layout: 'editorial',
  name: 'Easy',
  ...caseStudyTitles.easy,
  category: 'Consumer App',
  editorialStyle: 'product',
  role: 'Product Design Lead',
  mediaCornerRadius: 16,
  openingMetrics: [
    { value: '6%', suffix: '', label: 'Feature Adoption', detail: 'Within the first month' },
    { value: '~75%', suffix: '', label: 'Coupon Redemption', detail: 'Within the first month' },
  ],
  hero: video("easy-hero-desktop-motion", "Easy Coupons desktop hero animation", "8 / 5"),
  mobileHero: video("easy-hero-mobile-motion", "Easy Coupons mobile hero animation", "1 / 1"),
  sections: [
    chapter("01", "A discount nobody really trusted", [
      "Easy listed local discounts that customers could show at the counter. Businesses could leave an offer up indefinitely, so customers had to trust that the person behind the counter would still honor it.",
      "Business owners told Customer Success that customers rarely used their coupons. We couldn't verify that because redemption happened offline, outside anything Easy could measure.",
    ], [
      { mode: 'carousel', assets: [
        video("easy-discovery-gallery-01-coupon-card-before-after-motion", "The coupon card before and after adding in-app purchases", "1 / 1"),
        image("easy-discovery-gallery-02-business-profile-before-png", "Business profile with the original offline discount", "1 / 1"),
        image("easy-discovery-gallery-03-business-profile-after-png", "Redesigned business profile with purchasable coupons", "1 / 1"),
        image("easy-discovery-gallery-04-offline-discount-png", "Original offline discount", "1 / 1"),
        image("easy-discovery-gallery-05-purchasable-coupon-png", "Coupon available for in-app purchase", "1 / 1"),
      ] },
    ]),
    chapter("02", "Making the promise more real", [
      "We believed paying for a coupon in Easy could make the offer more reliable. Customers would arrive with a confirmed purchase, businesses would have a clear commitment to honor it, and Easy would take responsibility for its part in the transaction.",
    ]),
    chapter("03", "The real problem was trust", [
      "I led design with Product, Customer Success, and Engineering. We worked through payment, verification, delivery, redemption, and support. For the first time, we could measure the digital purchase journey.",
    ], [
      { mode: 'grid', assets: [
        productGridVideo("easy-product-grid-01-coupon-selection-png", "Coupon selection"),
        productGridVideo("easy-product-grid-02-offer-details-png", "Offer details and purchase terms"),
        productGridVideo("easy-product-grid-03-purchase-confirmation-support-png", "Purchase confirmation and customer support"),
        productGridVideo("easy-product-grid-04-social-proof-scarcity-png", "Offer popularity and availability"),
      ] },
    ]),
    chapter("04", "Shorter isn't always better", [
      "My first instinct was to shorten checkout. In sessions with 15 users, I saw that people needed time to understand what they were buying, what it included, how long it was valid, and what would happen after they paid.",
    ], [
      { mode: 'grid', assets: [
        image("easy-confidence-grid-01-direct-checkout-flow-png", "Direct-to-checkout flow", "9 / 11"),
        image("easy-confidence-grid-02-offer-details-flow-png", "Purchase flow with an offer details step", "9 / 11"),
      ] },
    ]),
    chapter("05", "Giving users clarity before purchase", [
      "We added an offer details screen before checkout and made popularity, availability, and terms easier to find. That extra step gave customers the information they needed to decide whether the coupon was worth buying.",
    ], [
      { mode: 'scroll', cardAspectRatio: 9 / 13,
        assets: [
          image("easy-confidence-scroll-01-coupon-selection-png", "Coupon selection", "9 / 13"),
          video("easy-confidence-scroll-02-offer-details-motion", "Offer details scroll until the purchase button is enabled", "9 / 13"),
          image("easy-confidence-scroll-03-checkout-png", "Checkout screen", "9 / 13"),
          image("easy-confidence-scroll-04-purchase-confirmation-png", "Purchase confirmation", "9 / 13"),
        ],
      },
    ]),
    chapter("06", "When conversion isn't everything", [
      "An unverified phone number could mean someone paid for a coupon they never got. In our comparison, verifying details after checkout reached 8% adoption. Verifying before payment reached 6%.",
    ], [
      { mode: 'grid', assets: [
        image("easy-verification-grid-01-after-checkout-8-percent-png", "Verification after checkout, 8% adoption, not selected", "9 / 11"),
        image("easy-verification-grid-02-before-checkout-6-percent-png", "Verification before checkout, 6% adoption, selected", "9 / 11"),
      ] },
      { mode: 'scroll', cardAspectRatio: 9 / 13,
        introduction: [
          "We chose to verify before payment so we knew where to send the coupon and how to reach the customer if anything went wrong. We accepted lower adoption in the test for more confidence in delivery. The longer-term impact still needed to be tested.",
        ],
        assets: [
          image("easy-verification-scroll-01-coupon-selection-png", "Coupon selection before verification", "9 / 13"),
          image("easy-verification-scroll-02-offer-details-png", "Offer details before verification", "9 / 13"),
          video("easy-verification-scroll-03-contact-details-motion", "Entering contact details before checkout", "9 / 13"),
          video("easy-verification-scroll-04-otp-confirmation-motion", "Entering and confirming a verification code", "9 / 13"),
        ],
      },
    ]),
    chapter("07", "The other side of commerce", [
      "A customer still had to redeem the coupon at a physical business. We considered QR codes and manual codes against our technical constraints and what staff could handle at the counter.",
      "We also needed to give customers a clear way to get help if something went wrong. Once they paid through Easy, coupon delivery, redemption, and support were all part of the experience we were responsible for.",
    ]),
    chapter("08", "From discounts to real transactions", [
      "In the first month, 6% of Easy’s active users bought a coupon and about 75% of purchased coupons were redeemed. We recorded 5,400 coupon claims in a quarter and onboarded 850 businesses.",
      "Moving purchases into Easy made the path from discovery to payment measurable. I left before we could study longer-term redemption, so the first-month figures are the extent of what I can report.",
    ]),
  ],
  metadata: [
    { label: 'Role', value: 'Product Design Lead' },
    { label: 'Timeline', value: '6 months (Q4 2023 – Q1 2024)' },
    { label: 'Collaborators', value: 'Product Management, Customer Success, developers, and business owners' },
  ],
}
