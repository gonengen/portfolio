import HeroImageTrail from './HeroImageTrail'
import { EditorialHeadline } from './case-study/EditorialHeader'
import faceIcon from '@assets/Icons/Property 1=face_5.svg'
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
      <p className="editorial-header-meta type-caption">
        <img src={faceIcon} alt="" width="24" height="24" />
        <span>Senior Product Designer · Brand Designer · AI Builder</span>
      </p>
    </section>
  )
}
