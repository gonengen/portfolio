import coffee from '@assets/design-process/coffee.webp'
import pizza from '@assets/design-process/pizza.webp'
import cookie from '@assets/design-process/cookie.webp'
import './DesignProcess.css'

const offers = [
  { title: 'Margherita slice', points: 150, image: pizza, alt: 'Margherita pizza with fresh basil' },
  { title: 'Sea salt cookie', points: 80, image: cookie, alt: 'Chocolate chunk cookies with sea salt' },
]

const icons = {
  rewards: 'M4 10h16v10H4z M3 6h18v4H3z M12 6v14 M12 6H8a2 2 0 1 1 2-2l2 2Zm0 0h4a2 2 0 1 0-2-2l-2 2Z',
  activity: 'M4 20h16 M6 16v-4 M12 16V8 M18 16V4',
  account: 'M4 20v-2a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v2 M12 10a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z',
  points: 'M12 2c0 6 4 10 10 10-6 0-10 4-10 10 0-6-4-10-10-10 6 0 10-4 10-10Z',
}

function RewardIcon({ name }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={icons[name]} />
    </svg>
  )
}

function FeaturedReward() {
  return (
    <article className="rewards-feature">
      <img src={coffee} alt="Cappuccino with latte art" width="650" height="238" loading="lazy" />
      <div className="rewards-feature-copy">
        <p>Featured reward</p>
        <h4>One on the house.</h4>
        <p>Any barista-made coffee</p>
        <span className="rewards-feature-price">100 pts</span>
      </div>
    </article>
  )
}

function RewardsScreen() {
  return (
    <div className="rewards-device">
      <div className="rewards-screen">
        <header className="rewards-header">
          <p className="rewards-wordmark">good habit<span>.</span></p>
          <p className="rewards-balance"><RewardIcon name="points" /> 60 pts</p>
        </header>
        <div className="rewards-content">
          <h3>Your rewards</h3>
          <FeaturedReward />
          <div className="rewards-goal">
            <div>
              <label htmlFor="coffee-progress">A free coffee is brewing</label>
              <span>60 / 100 pts</span>
            </div>
            <progress id="coffee-progress" max="100" value="60" />
          </div>
          <h4 className="rewards-more">More to redeem</h4>
          <ul className="rewards-offers" role="list">
            {offers.map(({ title, points, image, alt }) => (
              <li key={title} className="rewards-offer">
                <img src={image} alt={alt} width="540" height="238" loading="lazy" />
                <div><h5>{title}</h5><p>{points} pts</p></div>
              </li>
            ))}
          </ul>
        </div>
        <ul className="rewards-tabs" aria-label="App navigation preview" role="list">
          {Object.entries({ rewards: 'Rewards', activity: 'Activity', account: 'Account' }).map(([name, label]) => (
            <li key={name} aria-current={name === 'rewards' ? 'page' : undefined}>
              <RewardIcon name={name} />{label}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default function DesignProcess() {
  return (
    <section id="design-process" className="v4-section v4-design-process" aria-labelledby="design-process-title">
      <div className="process-composition">
        <div className="process-intro">
          <p className="process-stage">03 <span aria-hidden="true">/</span> Visual Design</p>
          <h2 id="design-process-title">From Idea to Interaction</h2>
          <p>A look at how structure, visual design, and interaction come together.</p>
        </div>
        <div className="process-visual"><RewardsScreen /></div>
      </div>
    </section>
  )
}
