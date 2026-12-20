import HeroImageTrail from './HeroImageTrail'
import { EditorialHeadline } from './case-study/EditorialHeader'
import './HomeHero.css'

export default function HomeHero() {
  return (
    <section className="v4-hero" aria-labelledby="home-title">
      <div className="v4-hero-canvas">
        <HeroImageTrail />
        <EditorialHeadline as="h1" id="home-title">
          <span>I build smart and</span>
          <span>beautiful experiences. Fast.</span>
        </EditorialHeadline>
      </div>
    </section>
  )
}
