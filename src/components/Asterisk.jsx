import { useEffect, useRef } from 'react'
import { pickInteractionColor } from '../data/interactionPalette'
import './Asterisk.css'

const maximumSpeed = 180
const acceleration = maximumSpeed / 3
const braking = maximumSpeed / 1.6

export default function Asterisk({ variant = 'simple', inline = false }) {
  const mark = useRef(null)
  const rotor = useRef(null)
  const previousColor = useRef(null)
  const motion = useRef(null)
  const hovered = useRef(false)

  function changeColor() {
    const color = pickInteractionColor(previousColor.current)
    previousColor.current = color
    mark.current.style.setProperty('--asterisk-color', `var(--palette-${color})`)
  }

  useEffect(() => {
    if (variant !== 'playful') return
    const preference = matchMedia('(prefers-reduced-motion: reduce)')
    const shape = rotor.current
    let angle = 0
    let velocity = 0
    let previousTime = 0
    let frame = 0
    let interval = 0

    function spin(now) {
      const elapsed = Math.min((now - previousTime) / 1000, .1)
      previousTime = now
      const target = hovered.current ? maximumSpeed : 0
      const rate = hovered.current ? acceleration : braking
      const rampTime = Math.min(elapsed, Math.abs(target - velocity) / rate)
      const nextVelocity = velocity + Math.sign(target - velocity) * rate * rampTime
      angle = (angle + (velocity + nextVelocity) * rampTime / 2 + target * (elapsed - rampTime)) % 360
      velocity = nextVelocity
      shape.style.rotate = `${angle}deg`
      frame = hovered.current || velocity > 0 ? requestAnimationFrame(spin) : 0
    }

    function syncMotion() {
      if (!hovered.current || preference.matches) {
        clearInterval(interval)
        interval = 0
      }
      if (preference.matches) {
        cancelAnimationFrame(frame)
        frame = 0
        velocity = 0
        return
      }
      if (!hovered.current) return
      if (!interval) interval = window.setInterval(changeColor, 1000)
      if (!frame) {
        previousTime = performance.now()
        frame = requestAnimationFrame(spin)
      }
    }

    motion.current = syncMotion
    preference.addEventListener('change', syncMotion)
    return () => {
      motion.current = null
      cancelAnimationFrame(frame)
      clearInterval(interval)
      preference.removeEventListener('change', syncMotion)
    }
  }, [variant])

  function enter(event) {
    if (event.pointerType === 'touch' || hovered.current) return
    hovered.current = true
    changeColor()
    mark.current.setAttribute('data-asterisk-hover', '')
    motion.current?.()
  }

  function leave() {
    hovered.current = false
    mark.current.removeAttribute('data-asterisk-hover')
    motion.current?.()
  }

  const pointerEvents = {
    onPointerEnter: enter,
    onPointerLeave: leave,
    onPointerCancel: leave,
  }

  if (inline) {
    return <span ref={mark} className="asterisk asterisk--inline" aria-hidden="true" {...pointerEvents}>{'✳\uFE0E'}</span>
  }

  return (
    <svg ref={mark} className="asterisk" aria-hidden="true" width="48" height="48" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" {...pointerEvents}>
      <g ref={rotor} className="asterisk-rotor">
        <path d="M24 5v38M7.55 14.5l32.9 19m0-19-32.9 19" />
      </g>
    </svg>
  )
}
