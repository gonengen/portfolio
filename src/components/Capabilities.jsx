import { useEffect, useRef } from 'react'
import Icon from './Icon'
import productIcon from '@assets/capabilities/panels-top-left.svg'
import brandIcon from '@assets/capabilities/pen-tool.svg'
import websiteIcon from '@assets/capabilities/app-window.svg'
import motionIcon from '@assets/capabilities/clapperboard.svg'
import codeIcon from '@assets/capabilities/code-xml.svg'
import systemsIcon from '@assets/capabilities/component.svg'
import './Capabilities.css'

const services = [
  { title: 'Product Design', icon: productIcon },
  { title: 'Brand Identity', icon: brandIcon },
  { title: 'Websites', icon: websiteIcon },
  { title: 'Motion & Illustration', icon: motionIcon },
  { title: 'AI & Code', icon: codeIcon },
  { title: 'Design Systems', icon: systemsIcon },
]

const fanQuery = '(min-width: 62rem) and (min-height: 33.75rem) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)'
const lastCard = services.length - 1
// The middle 56% of each card's scroll interval is a stationary hold.
const transitionPortion = 0.22
const arcAngle = 9
const clamp = (value, min, max) => Math.max(min, Math.min(max, value))
const smoothstep = (value) => value * value * (3 - 2 * value)

export default function Capabilities() {
  const trackRef = useRef(null)
  const panelRef = useRef(null)
  const listRef = useRef(null)

  useEffect(() => {
    const track = trackRef.current
    const panel = panelRef.current
    const list = listRef.current
    const cards = Array.from(list.children)
    const media = window.matchMedia(fanQuery)
    let frame = 0
    let visibleIndex = -1

    function getPosition() {
      const distance = Math.max(1, track.offsetHeight - panel.offsetHeight)
      const top = track.getBoundingClientRect().top
      const position = clamp(-top / distance, 0, 1) * cards.length
      return { distance, top, position }
    }

    function renderReveal() {
      const { position } = getPosition()
      const index = Math.min(Math.floor(position), lastCard)
      const phase = position - index
      const entrance = smoothstep(clamp(phase / transitionPortion, 0, 1))
      const exit = smoothstep(clamp((phase - (1 - transitionPortion)) / transitionPortion, 0, 1))

      // Both cards are transparent at the boundary, including when scrolling backward.
      if (visibleIndex !== -1 && visibleIndex !== index) {
        cards[visibleIndex].style.setProperty('--fan-opacity', '0')
      }

      const card = cards[index]
      card.style.setProperty('--fan-angle', `${(1 - entrance - exit) * arcAngle}deg`)
      card.style.setProperty('--fan-opacity', String(entrance - exit))
      visibleIndex = index
    }

    function requestRender() {
      if (frame || !media.matches) return
      frame = window.requestAnimationFrame(() => {
        frame = 0
        renderReveal()
      })
    }

    function handleModeChange() {
      if (media.matches) {
        list.tabIndex = 0
        list.setAttribute('aria-keyshortcuts', 'ArrowLeft ArrowRight Home End')
        renderReveal()
      } else {
        list.removeAttribute('tabindex')
        list.removeAttribute('aria-keyshortcuts')
      }
    }

    function handleKeyDown(event) {
      if (!media.matches || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
      const { distance, top, position } = getPosition()
      const current = Math.min(Math.floor(position), lastCard)
      let next
      switch (event.key) {
        case 'ArrowLeft': next = current + 1; break
        case 'ArrowRight': next = current - 1; break
        case 'Home': next = 0; break
        case 'End': next = lastCard; break
        default: return
      }
      event.preventDefault()
      const progress = (clamp(next, 0, lastCard) + 0.5) / cards.length
      window.scrollTo({ top: window.scrollY + top + progress * distance, behavior: 'instant' })
    }

    handleModeChange()
    media.addEventListener('change', handleModeChange)
    window.addEventListener('scroll', requestRender, { passive: true })
    window.addEventListener('resize', requestRender)
    list.addEventListener('keydown', handleKeyDown)
    return () => {
      window.cancelAnimationFrame(frame)
      media.removeEventListener('change', handleModeChange)
      window.removeEventListener('scroll', requestRender)
      window.removeEventListener('resize', requestRender)
      list.removeEventListener('keydown', handleKeyDown)
    }
  }, [])

  return (
    <section className="v4-section v4-capabilities-section" aria-labelledby="capabilities-title">
      <div className="v4-fan-track" ref={trackRef}>
        <div className="v4-fan-panel" ref={panelRef}>
          <h2 id="capabilities-title">Things I&apos;m good at.</h2>
          <div className="v4-fan-stage">
            <ol className="v4-fan-cards" ref={listRef} aria-label="Capabilities">
              {services.map(({ title, icon }, index) => (
                <li className="v4-fan-card" key={title}>
                  <span className="v4-fan-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                  <h3>{title}</h3>
                  <Icon src={icon} className="v4-fan-icon" />
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
