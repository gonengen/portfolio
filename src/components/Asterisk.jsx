import { useEffect, useRef } from 'react'
import { pickInteractionColor } from '../data/interactionPalette'
import './Asterisk.css'

const maximumSpeed = 180
const acceleration = maximumSpeed / 3
const braking = maximumSpeed / 1.6

export default function Asterisk({ variant = 'simple', hoverTarget }) {
  const mark = useRef(null)
  const rotor = useRef(null)
  const previousColor = useRef(null)

  useEffect(() => {
    const icon = mark.current
    const tile = hoverTarget.current
    const shape = rotor.current
    const preference = matchMedia('(prefers-reduced-motion: reduce)')
    const playful = variant === 'playful'
    let hovered = false
    let angle = 0
    let velocity = 0
    let previousTime = 0
    let frame = 0
    let interval = 0

    function changeColor() {
      const color = pickInteractionColor(previousColor.current)
      previousColor.current = color
      icon.style.setProperty('--asterisk-color', `var(--palette-${color})`)
    }

    function spin(now) {
      const elapsed = Math.min((now - previousTime) / 1000, .1)
      previousTime = now
      const target = hovered ? maximumSpeed : 0
      const rate = hovered ? acceleration : braking
      const rampTime = Math.min(elapsed, Math.abs(target - velocity) / rate)
      const nextVelocity = velocity + Math.sign(target - velocity) * rate * rampTime
      angle = (angle + (velocity + nextVelocity) * rampTime / 2 + target * (elapsed - rampTime)) % 360
      velocity = nextVelocity
      shape.style.rotate = `${angle}deg`
      frame = hovered || velocity > 0 ? requestAnimationFrame(spin) : 0
    }

    function syncMotion() {
      if (!playful) return
      if (!hovered || preference.matches) {
        clearInterval(interval)
        interval = 0
      }
      if (preference.matches) {
        cancelAnimationFrame(frame)
        frame = 0
        velocity = 0
        return
      }
      if (!hovered) return
      if (!interval) interval = window.setInterval(changeColor, 1000)
      if (!frame) {
        previousTime = performance.now()
        frame = requestAnimationFrame(spin)
      }
    }

    function enter(event) {
      if (event.pointerType === 'touch' || hovered) return
      hovered = true
      changeColor()
      icon.setAttribute('data-asterisk-hover', '')
      syncMotion()
    }

    function leave() {
      hovered = false
      icon.removeAttribute('data-asterisk-hover')
      syncMotion()
    }

    tile.addEventListener('pointerenter', enter)
    tile.addEventListener('pointerleave', leave)
    tile.addEventListener('pointercancel', leave)
    if (playful) preference.addEventListener('change', syncMotion)
    return () => {
      cancelAnimationFrame(frame)
      clearInterval(interval)
      tile.removeEventListener('pointerenter', enter)
      tile.removeEventListener('pointerleave', leave)
      tile.removeEventListener('pointercancel', leave)
      preference.removeEventListener('change', syncMotion)
    }
  }, [hoverTarget, variant])

  return (
    <svg ref={mark} className="asterisk" aria-hidden="true" width="48" height="48" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5">
      <g ref={rotor} className="asterisk-rotor">
        <path d="M24 5v38M7.55 14.5l32.9 19m0-19-32.9 19" />
      </g>
    </svg>
  )
}
