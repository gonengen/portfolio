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
const start = 0.08
const end = 0.92
const clamp = (value, min, max) => Math.max(min, Math.min(max, value))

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

    function getPosition() {
      const distance = Math.max(1, track.offsetHeight - panel.offsetHeight)
      const top = track.getBoundingClientRect().top
      const progress = clamp((-top / distance - start) / (end - start), 0, 1)
      return { distance, top, position: progress * lastCard }
    }

    function renderFan() {
      const { position } = getPosition()
      cards.forEach((card, index) => {
        // Wrap only outside the visible arc. Upcoming cards enter from the left.
        const half = services.length / 2
        const offset = (index - position + services.length + half) % services.length - half
        const depth = Math.abs(offset)
        card.style.setProperty('--fan-angle', `${-offset * 25}deg`)
        card.style.setProperty('--fan-order', String(1000 - Math.round(depth * 100)))
        card.style.setProperty('--fan-opacity', String(clamp((2 - depth) / 0.45, 0, 1)))
      })
    }

    function requestRender() {
      if (frame || !media.matches) return
      frame = window.requestAnimationFrame(() => {
        frame = 0
        renderFan()
      })
    }

    function handleModeChange() {
      if (media.matches) {
        list.tabIndex = 0
        list.setAttribute('aria-keyshortcuts', 'ArrowLeft ArrowRight Home End')
        renderFan()
      } else {
        list.removeAttribute('tabindex')
        list.removeAttribute('aria-keyshortcuts')
      }
    }

    function handleKeyDown(event) {
      if (!media.matches || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
      const { distance, top, position } = getPosition()
      const current = Math.round(position)
      let next
      switch (event.key) {
        case 'ArrowLeft': next = current + 1; break
        case 'ArrowRight': next = current - 1; break
        case 'Home': next = 0; break
        case 'End': next = lastCard; break
        default: return
      }
      event.preventDefault()
      const progress = start + (end - start) * clamp(next, 0, lastCard) / lastCard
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
