import faceIcon from '@assets/Icons/Property 1=face_5.svg'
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
const strong = (text) => ({ emphasis: 'strong', text })

export const easyData = {
  layout: 'editorial',
  name: 'Easy',
  ...caseStudyTitles.easy,
  category: 'Consumer App',
  categoryBesideName: true,
  editorialStyle: 'easy',
  headerIcon: faceIcon,
  separateImpact: true,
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
      "Imagine walking into a restaurant, showing the owner a discount on your phone, and hoping they'll actually honor it.",
      "That was essentially how coupons worked at Easy.",
      "Users could discover discounts offered by local businesses, but the actual transaction happened offline.",
      "There was no purchase, no payment, and often no clear indication of who was responsible for honoring the offer.",
      "Business owners started telling our Customer Success team that customers were rarely using their coupons.",
      "Since redemption happened offline, we had no reliable way of measuring how often those discounts were actually used.",
      "And there was something inherently unconvincing about the experience. A business could offer a 30% discount, leave it there indefinitely, and seemingly forget about it.",
      "As a customer, would you really feel comfortable walking into that business and asking for your discount?",
      [strong("The feature offered a discount, but it didn't offer much confidence.")],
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
      "Our hypothesis was that turning a discount into an actual purchase could change the relationship between the customer, the business, and Easy.",
      "Instead of showing up with a screenshot and hoping for the best, customers would arrive with something they had already paid for.",
      "Businesses, in turn, would have a clearer commitment to honor what they had sold.",
      "Easy would also become an active part of the transaction rather than simply the place where customers discovered the offer.",
    ]),
    chapter("03", "The real problem was trust", [
      [strong("Commerce was the solution. Trust was the problem.")],
      "What initially looked like a coupon redesign quickly became something much bigger.",
      "I led the product design effort alongside Product, Customer Success, and Engineering, to design the purchase and payment flow.",
      "That work also covered contact verification, coupon delivery, redemption, and customer support.",
      "For the first time, we could also measure behavior throughout the digital purchase journey.",
      "We weren't just redesigning a feature. We were introducing a new way for people to interact with Easy.",
    ], [
      { mode: 'grid', assets: [
        productGridVideo("easy-product-grid-01-coupon-selection-png", "Coupon selection"),
        productGridVideo("easy-product-grid-02-offer-details-png", "Offer details and purchase terms"),
        productGridVideo("easy-product-grid-03-purchase-confirmation-support-png", "Purchase confirmation and customer support"),
        productGridVideo("easy-product-grid-04-social-proof-scarcity-png", "Offer popularity and availability"),
      ] },
    ]),
    chapter("04", "Shorter isn't always better", [
      "Like most designers working on a purchase flow, my initial instinct was to remove as much friction as possible.",
      "The fewer steps between discovering an offer and paying for it, the better. Or so I thought.",
      "We tested the experience with 15 users and discovered that getting people to checkout faster wasn't necessarily helping them make a decision.",
      "They wanted to understand what they were buying, what the offer included, how long it was valid for, and what would happen after they paid.",
      "The shorter flow was efficient, but it was asking users to make a commitment before they felt ready.",
    ], [
      { mode: 'grid', assets: [
        image("easy-confidence-grid-01-direct-checkout-flow-png", "Direct-to-checkout flow", "9 / 11"),
        image("easy-confidence-grid-02-offer-details-flow-png", "Purchase flow with an offer details step", "9 / 11"),
      ] },
    ]),
    chapter("05", "Giving users clarity before purchase", [
      "So instead of removing another step, we introduced one.",
      "A dedicated offer details screen gave customers the information they needed before reaching checkout.",
      "We also made the offer's popularity, availability, and terms more visible throughout the experience.",
    ], [
      { mode: 'scroll', cardAspectRatio: 9 / 13,
        assets: [
          image("easy-confidence-scroll-01-coupon-selection-png", "Coupon selection", "9 / 13"),
          video("easy-confidence-scroll-02-offer-details-motion", "Offer details scroll until the purchase button is enabled", "9 / 13"),
          image("easy-confidence-scroll-03-checkout-png", "Checkout screen", "9 / 13"),
          image("easy-confidence-scroll-04-purchase-confirmation-png", "Purchase confirmation", "9 / 13"),
        ],
        reflection: [
          [strong("Sometimes the most effective way to reduce friction is to add a step.")],
          "The distinction is between the effort required to complete an action and the uncertainty involved in deciding whether to take it.",
        ],
      },
    ]),
    chapter("06", "When conversion isn't everything", [
      "Introducing payments also meant introducing a responsibility we hadn't previously needed to think about in quite the same way.",
      "We had to make sure customers could actually receive what they had purchased.",
      "Easy already had users' phone numbers and email addresses, but those details hadn't necessarily been verified.",
      "With real transactions taking place, an incorrect phone number was no longer just an inconvenience. It could mean a customer paying for a coupon and never receiving it.",
      "We explored two different approaches.",
      "The first allowed users to complete checkout before verifying their contact details. The second asked them to verify those details before paying.",
      "The first approach reached 8% adoption. The second reached 6%.",
      "If immediate conversion had been our only consideration, the decision would have been straightforward.",
    ], [
      { mode: 'grid', assets: [
        image("easy-verification-grid-01-after-checkout-8-percent-png", "Verification after checkout, 8% adoption, not selected", "9 / 11"),
        image("easy-verification-grid-02-before-checkout-6-percent-png", "Verification before checkout, 6% adoption, selected", "9 / 11"),
      ] },
      { mode: 'scroll', cardAspectRatio: 9 / 13,
        introduction: [
          "But we chose the second approach.",
          "Verifying contact details before payment meant we could enter the transaction knowing where to deliver the coupon.",
          "We would also know how to reach the customer if something went wrong.",
          "It also introduced a more reliable foundation for future customer communication and follow-up.",
        ],
        assets: [
          image("easy-verification-scroll-01-coupon-selection-png", "Coupon selection before verification", "9 / 13"),
          image("easy-verification-scroll-02-offer-details-png", "Offer details before verification", "9 / 13"),
          video("easy-verification-scroll-03-contact-details-motion", "Entering contact details before checkout", "9 / 13"),
          video("easy-verification-scroll-04-otp-confirmation-motion", "Entering and confirming a verification code", "9 / 13"),
        ],
        reflection: [
          [strong("We accepted more friction upfront in exchange for greater confidence in what happened next.")],
          "It was a product decision, not simply a conversion optimization exercise.",
          "And while we believed this approach would create a better long-term experience, that longer-term impact still needed to be validated.",
        ],
      },
    ]),
    chapter("07", "The other side of commerce", [
      "Of course, purchasing a coupon was only half the experience.",
      "The customer still needed to walk into a physical business and redeem it.",
      "That meant designing for another user entirely: the business owner or the person standing behind the counter.",
      "We considered different redemption mechanisms, including QR codes and manual codes, while taking into account the technical constraints and the realities of operating a local business.",
      "A redemption experience that looked elegant on a customer's phone wouldn't be particularly useful if it created unnecessary work for the merchant.",
      "The same principle applied to customer support. Once people started spending real money through Easy, they needed a clear place to turn when something didn't go according to plan.",
      "Commerce doesn't end when someone presses Pay.",
      "It ends when they receive what they paid for.",
    ]),
    chapter("08", "From discounts to real transactions", [
      ["Within the first month, ", strong("6% of Easy's active users"), " had purchased at least one coupon."],
      "About 75% of purchased coupons were redeemed within the first month.",
      "We recorded 5,400 coupon claims over a quarter, and 850 businesses were onboarded to the new experience.",
      "More importantly, we had transformed an offline feature with limited visibility into a measurable digital commerce journey.",
      "For the first time, we could begin to understand how people discovered offers, progressed through the purchase flow, and interacted with the experience after making a purchase.",
      "There was still more to learn. I left Easy before we could complete a longer-term study of redemption behavior.",
      "I can't claim that we had solved every part of the journey.",
      "But the project changed how I think about conversion.",
      "A shorter flow isn't necessarily a better flow. A higher conversion rate isn't necessarily the better product decision. And a discount isn't necessarily valuable if the customer doesn't trust the promise behind it.",
      [strong("Before asking people to act faster, give them a reason to feel confident about acting at all.")],
    ]),
  ],
  metadata: [
    { label: 'Role', value: 'Product Design Lead' },
    { label: 'Timeline', value: '6 months (Q4 2023 – Q1 2024)' },
    { label: 'Collaborators', value: 'Product Management, Customer Success, developers, and business owners' },
  ],
}
