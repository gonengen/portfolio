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
const chapter = (heading, caption, blocks) => ({ heading, caption, blocks, chapter: true })
const prose = (paragraphs) => ({ type: 'prose', paragraphs })
const highlight = (text) => ({ type: 'highlight', text })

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
    chapter("A discount nobody really trusted", "Prologue", [
      prose([
        "Imagine walking into a restaurant, showing the owner a discount on your phone, and hoping they'll actually honor it.",
        "That was essentially how coupons worked at Easy. Businesses could publish discounts and leave them available indefinitely. Customers had no way of knowing whether an offer was still relevant or whether the person behind the counter would recognize it.",
      ]),
      { type: 'gallery', mode: 'carousel', assets: [
        video("easy-discovery-gallery-01-coupon-card-before-after-motion", "The coupon card before and after adding in-app purchases", "1 / 1"),
        image("easy-discovery-gallery-02-business-profile-before-png", "Business profile with the original offline discount", "1 / 1"),
        image("easy-discovery-gallery-03-business-profile-after-png", "Redesigned business profile with purchasable coupons", "1 / 1"),
        image("easy-discovery-gallery-04-offline-discount-png", "Original offline discount", "1 / 1"),
        image("easy-discovery-gallery-05-purchasable-coupon-png", "Coupon available for in-app purchase", "1 / 1"),
      ] },
      prose([
        "Business owners began telling our Customer Success team that customers rarely used their coupons. We couldn't verify those reports because redemption happened offline, outside anything Easy could measure.",
      ]),
      highlight("The offer was visible, but there was very little holding either side to it."),
    ]),
    chapter("Making the promise more real", "The Premise", [
      prose([
        "We believed that allowing customers to purchase coupons directly through Easy could change the relationship between customers and businesses. A customer would arrive with a confirmed purchase, and the business would have a clear commitment to honor it.",
        "What started as an attempt to improve an existing feature quickly became a much larger product challenge.",
      ]),
      { type: 'gallery', mode: 'grid', assets: [
        productGridVideo("easy-product-grid-01-coupon-selection-png", "Coupon selection"),
        productGridVideo("easy-product-grid-02-offer-details-png", "Offer details and purchase terms"),
        productGridVideo("easy-product-grid-03-purchase-confirmation-support-png", "Purchase confirmation and customer support"),
        productGridVideo("easy-product-grid-04-social-proof-scarcity-png", "Offer popularity and availability"),
      ] },
      prose([
        "I led the design effort alongside Product, Customer Success, and Engineering. We needed to introduce payments, contact verification, coupon delivery, redemption, and customer support, all within an application that hadn't previously handled this kind of transaction.",
        "For the first time, we would also be able to measure the digital purchase journey and understand where customers were dropping off.",
      ]),
    ]),
    chapter("Shorter isn't always better", "The Turning Point", [
      prose([
        "My first instinct was to make purchasing a coupon as quick as possible. I wanted to reduce the number of steps between discovering an offer and paying for it.",
        "During usability sessions with 15 users, however, I saw that getting people to checkout quickly wasn't necessarily helping them make a decision. They wanted to understand what they were buying, what was included, how long the offer was valid, and what would happen after they paid.",
      ]),
      { type: 'gallery', mode: 'grid', assets: [
        image("easy-confidence-grid-01-direct-checkout-flow-png", "Direct-to-checkout flow", "9 / 11"),
        image("easy-confidence-grid-02-offer-details-flow-png", "Purchase flow with an offer details step", "9 / 11"),
      ] },
      highlight("Removing a step had also removed information customers needed to feel comfortable making a purchase."),
      prose([
        "We introduced a dedicated offer details screen before checkout, made popularity and availability more visible, and organized the terms and frequently asked questions so customers could find the information they needed.",
        "The resulting journey was longer than my initial proposal, but it gave customers more room to make an informed decision.",
      ]),
      { type: 'gallery', mode: 'scroll', cardAspectRatio: 9 / 13,
        assets: [
          image("easy-confidence-scroll-01-coupon-selection-png", "Coupon selection", "9 / 13"),
          video("easy-confidence-scroll-02-offer-details-motion", "Offer details scroll until the purchase button is enabled", "9 / 13"),
          image("easy-confidence-scroll-03-checkout-png", "Checkout screen", "9 / 13"),
          image("easy-confidence-scroll-04-purchase-confirmation-png", "Purchase confirmation", "9 / 13"),
        ],
      },
    ]),
    chapter("When conversion isn't everything", "The Dilemma", [
      prose([
        "Easy already had customers' phone numbers and email addresses, but those details hadn't previously been verified. With real money involved, an incorrect phone number or email address could mean that someone paid for a coupon they never received.",
        "We compared two approaches. The first allowed customers to complete their purchase before verifying their contact details and reached 8% adoption. The second introduced verification before payment and reached 6%.",
      ]),
      { type: 'gallery', mode: 'grid', assets: [
        { ...image("easy-verification-grid-01-after-checkout-8-percent-png", "Verification after checkout, 8% adoption, not selected", "9 / 11"), caption: "Verification after checkout, 8% adoption, not selected." },
        { ...image("easy-verification-grid-02-before-checkout-6-percent-png", "Verification before checkout, 6% adoption, selected", "9 / 11"), caption: "Verification before checkout, 6% adoption, selected." },
      ] },
      highlight("We chose the flow with lower adoption, accepting an immediate conversion trade-off in favor of more reliable coupon delivery."),
      prose([
        "Verifying contact details before payment gave us greater confidence that we could deliver the coupon and reach the customer if something went wrong.",
        "It was a deliberate product decision, rather than an attempt to optimize a single metric. Whether that decision would improve long-term trust, retention, or redemption was something we still needed to measure.",
      ]),
      { type: 'gallery', mode: 'scroll', cardAspectRatio: 9 / 13,
        assets: [
          image("easy-verification-scroll-01-coupon-selection-png", "Coupon selection before verification", "9 / 13"),
          image("easy-verification-scroll-02-offer-details-png", "Offer details before verification", "9 / 13"),
          video("easy-verification-scroll-03-contact-details-motion", "Entering contact details before checkout", "9 / 13"),
          video("easy-verification-scroll-04-otp-confirmation-motion", "Entering and confirming a verification code", "9 / 13"),
        ],
      },
    ]),
    chapter("The other side of commerce", "The Resolution", [
      prose([
        "Even after a successful purchase, the experience wasn't complete. Customers still needed to walk into a physical business and redeem their coupons, while staff needed a practical way to recognize and validate them.",
        "We explored QR codes and manual redemption codes, balancing technical constraints with the realities of what business owners and their employees could handle at the counter.",
      ]),
      prose([
        "We also introduced a clear way for customers to get help after purchasing a coupon.",
        "Once customers paid through Easy, our responsibility extended beyond helping them discover a business. Coupon delivery, redemption, and customer support had become part of the product experience.",
      ]),
    ]),
    chapter("From discounts to real transactions", "Epilogue", [
      prose([
        "Within the first month, 6% of Easy's active users purchased a coupon, and approximately 75% of purchased coupons were redeemed. We recorded 5,400 coupon claims in a quarter and onboarded 850 businesses.",
      ]),
      highlight("For the first time, we could measure how customers moved from discovering an offer to actually paying for it."),
      prose([
        "I left Easy before we could study longer-term redemption patterns or determine whether our verification decision improved customer retention. Those questions remained open.",
        "What we had established was a measurable commerce experience, connecting customers and local businesses through a transaction that Easy could actively support.",
      ]),
    ]),
  ],
  metadata: [
    { label: 'Role', value: 'Product Design Lead' },
    { label: 'Timeline', value: '6 months (Q4 2023 – Q1 2024)' },
    { label: 'Collaborators', value: 'Product Management, Customer Success, developers, and business owners' },
  ],
}
