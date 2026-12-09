import { caseStudyTitles } from './caseStudyTitles'
import heroImage from '@assets/easy_coupons /Case Name=Easy, Location=case atudy page.png'
import flowImage from '@assets/easy_coupons /easy-Coupons-flow-wide.png'
import overviewImage from '@assets/easy_coupons /easy-Coupons-overview-wide.png'
import offerDetailsImage from '@assets/easy_coupons /easy-Coupons-Offer Details-square.png'
import popularImage from '@assets/easy_coupons /easy-Coupons-Popular-square.png'
import supportImage from '@assets/easy_coupons /easy-Coupons-support-square.png'
import userFlowImage from '@assets/easy_coupons /easy-Coupons-user-flow-wide.png'

const image = (id, src, alt, aspectRatio = '8 / 5') => ({ id, src, alt, aspectRatio })
const missing = (id, aspectRatio, title, purpose, framing) => ({
  id, aspectRatio, placeholder: { title, purpose, framing },
})
const prose = (id, paragraphs, heading) => ({ id, type: 'prose', heading, paragraphs })
const media = (id, assets, width = 'full', label) => ({ id, type: 'media', assets, width, label })
const highlight = (id, variant, text) => ({ id, type: 'highlight', variant, text })
const strong = (text) => ({ emphasis: 'strong', text })
const italic = (text) => ({ emphasis: 'italic', text })

export const easyData = {
  layout: 'editorial',
  name: 'Easy',
  ...caseStudyTitles.easy,
  category: 'Consumer App',
  categoryBesideName: true,
  hero: image('easy-hero', heroImage, 'Easy’s coupon experience: offer details, offers from a local café, and a purchased coupon ready to present', '2880 / 1280'),
  mediaCornerRadius: 16,
  narrative: [
    prose('at-the-counter', [
      'You’d walk into a restaurant, show a discount on your phone, and find out at the counter whether you could use it. That was essentially how coupons worked in Easy: you found the offer in the app, and the rest happened at the business.',
      ['Business owners started telling Customer Success that people rarely used the coupons. ', strong('We heard that from businesses, not from a redemption report.'), ' Easy had no reliable way to measure what happened at the counter.'],
    ]),
    media('offline-origin', [
      missing('easy-offline-coupon', '4 / 3', 'The original offline coupon',
        'Show the coupon screen a customer presented to the business before in-app purchases existed.',
        '4:3 · One phone screen, cropped to keep the offer and instructions visible.'),
    ], 'inset'),
    prose('commerce', [
      [strong('I led product design for buying coupons in Easy.'), ' That meant going beyond the offer itself: customers needed to add a credit card, pay in the app, receive the coupon somewhere they could find it, and get help if anything went wrong.'],
      'Easy already stored phone numbers and email addresses, but it hadn’t verified them. Once people were paying, we needed to know the coupon could reach the right person.',
      'I worked with product managers and developers on the purchase and delivery flow. Customer Success brought us what they were hearing from businesses, and business owners helped us understand what would actually work at the counter.',
    ], 'From finding a deal to buying one'),
    prose('before-buying', [
      'At first, we tried to make buying a coupon as quick as possible. In testing, people saw the price, but still hesitated. They wanted to know what they were actually paying for.',
      ['I expanded the offer details to show ', strong('what was included, the amount due, and the conditions'), ' before people committed. FAQs made it easier to find answers, including whether they could cancel and which restrictions applied.'],
      'The number of previous purchasers and how many coupons were left gave people a reason to act on an offer they already understood. Those details helped with timing; they couldn’t answer whether the offer was right for them.',
    ], 'A faster checkout wasn’t enough'),
    media('purchase-experience-comparison', [
      missing('easy-short-purchase-flow', '16 / 9', 'The first, shorter purchase flow',
        'Show the original sequence before fuller offer details were added.',
        '16:9 · Two or three mobile screens, aligned at the same scale as the revised sequence.'),
      image('easy-revised-flow', flowImage, 'Revised flow with the café’s offers, a detailed coupon and price, and the confirmation screen with the delivered coupon'),
    ], 'comparison', 'Original shorter purchase flow compared with the revised sequence'),
    media('offer-detail-spread', [
      image('easy-offer-pricing', offerDetailsImage, 'Offer details for a café coupon, including the discounted price, amount due, and a purchase limit', '1 / 1'),
      image('easy-offer-signals', popularImage, 'Examples of offer discovery indicators, including claim counts, popular offers, and limited remaining availability', '1 / 1'),
      missing('easy-offer-terms', '16 / 9', 'FAQs and cancellation terms',
        'Show the original copy for cancellation, restrictions, and frequently asked questions.',
        '16:9 · Two tight crops, aligned so the terms can be read without enlarging the image.'),
    ], 'detail-spread', 'Offer pricing, decision-making signals, and terms'),
    prose('the-verification-decision', [
      'The PM wanted people to see the coupon details before asking them to verify their contact information. That made sense: they could understand the offer before doing any extra work.',
      'I argued for verifying earlier. It would help us deliver purchased coupons reliably and give Easy a way to reconnect with people who left checkout. I also knew that asking for a code so early could interrupt a purchase.',
      ['We tested both sequences. ', strong('Verifying later converted about 8% to purchase; verifying earlier converted about 6%.'), ' We went with earlier verification, accepting a difference of two percentage points.'],
    ], 'Where should verification happen?'),
    highlight('verification-tradeoff', 'pull-quote', 'We accepted a lower purchase conversion rate so we could verify where to send the coupon.'),
    media('variation-comparison', [
      missing('easy-variant-a', '16 / 9', 'A · Verify later · ≈8% purchase conversion',
        'Show the tested sequence with coupon details first and contact verification later.',
        '16:9 · Place screens in order; keep the same scale as variant B.'),
      missing('easy-variant-b', '16 / 9', 'B · Verify earlier · ≈6% purchase conversion',
        'Show the selected sequence with verification earlier in the purchase flow.',
        '16:9 · Match variant A so the change in sequence is obvious.'),
    ], 'comparison', 'A/B test: later verification versus the selected earlier-verification flow'),
    prose('verification-in-context', [
      'The test measured purchase conversion. It didn’t tell us how much earlier verification would improve delivery or follow-up over time; those were reasons for choosing it, not outcomes we’d proven.',
      'The decision created an awkward moment. Someone tapped a coupon and suddenly we were asking for a phone number, an email address, and verification codes. It could feel as if they’d been sent into an account setup flow.',
      ['I kept ', strong('the business identity and a preview of the selected coupon'), ' visible while people verified their details. I also explained why we were asking for them: so we could send the coupon to the right place.'],
    ], 'Keeping the offer in view'),
    media('verification-and-payment', [
      missing('easy-contextual-verification', '4 / 3', 'Verification with the coupon still visible',
        'Show the business identity, selected offer, verification fields, and the copy about where the coupon will be sent.',
        '4:3 · One complete screen and a tight crop of the offer preview and explanatory copy.'),
      missing('easy-payment', '16 / 9', 'Adding a card and paying inside Easy',
        'Show the original card connection screens and the step where the customer confirms payment.',
        '16:9 · Use two or three consecutive phone screens at the same scale.'),
    ], 'pair', 'Contextual verification and in-app payment'),
    prose('discovery', [
      'People still had to find the offers in the first place. On business pages, I moved them from a vertical stack into a carousel, so customers could see more than one offer without scrolling past the rest of the page.',
    ]),
    media('offer-discovery', [
      image('easy-location-carousel', overviewImage, 'Business page comparison showing a single offer in the original layout and a horizontal carousel of offers in the revised layout'),
    ], 'inset'),
    prose('at-redemption', [
      'After payment, the coupon still had to work in a real business. Owners helped us understand what their staff could use. We supported QR scanning where businesses had suitable equipment and manual code entry where they didn’t.',
      'Entering the code by hand took longer, but it meant a customer could still use their coupon. I kept support accessible from the coupon itself as well as during purchasing. If something went wrong at the counter, that was where people needed help.',
    ], 'Back at the counter'),
    media('redemption-and-support', [
      image('easy-customer-redemption', supportImage, 'Purchased coupon showing SMS delivery, a QR code, a numeric code, and a link to chat with support', '1 / 1'),
      missing('easy-business-redemption', '16 / 9', 'What the business sees at redemption',
        'Show QR scanning and manual code entry as two ways to redeem the same purchased coupon.',
        '16:9 · Pair the two original merchant views at a common scale.'),
    ], 'pair', 'Customer coupon and business-side redemption methods'),
    highlight('redeem-it', 'insight', 'The experience doesn’t end when someone buys a coupon. It ends when they redeem it.'),
    prose('measuring-the-journey', [
      ['In the first month, ', strong('6% of active users purchased at least one coupon'), '. We also recorded 5.4K quarterly coupon claims and onboarded 850 businesses. A claim, a purchase, and a redemption are different events; the first-month number tells us who bought, not who used a coupon at the counter.'],
      'Moving more of the experience into the app let us follow the digital journey and see where people stopped or continued. We hadn’t had that kind of visibility when most of the experience happened offline.',
    ], 'What we could measure'),
    media('journey-map', [
      image('easy-journey-map', userFlowImage, 'Project journey map tracing offer discovery, verification, checkout, coupon delivery, and redemption guidance'),
    ], 'inset'),
    media('showing-the-whole-journey', [
      missing('easy-complete-journey', '21 / 9', 'The full customer journey, from discovery to redemption',
        'Complete the existing journey map with the original payment, support, and in-store redemption screens.',
        '21:9 panoramic strip · Group the screens by stage, ending at the business rather than at payment.'),
    ], 'inset'),
    prose('what-i-would-test-next', [
      ['I left Easy not long after this phase, before we’d had enough time to study longer-term redemption. The question I would have taken into the next round of research was simple: ', italic('Did people who bought a coupon actually get to use it?')],
      'I’d start with anyone who didn’t, and find out what happened between paying and getting to the counter. That’s the part of the experience the purchase numbers couldn’t tell us about.',
    ]),
  ],
  metadata: [
    { label: 'Role', value: 'Senior Product Designer · UX Researcher' },
    { label: 'Timeline', value: '6 months (Q4 2023 – Q1 2024)' },
    { label: 'Collaborators', value: 'Product Management, Customer Success, developers, and business owners' },
  ],
}
