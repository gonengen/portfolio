import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { capabilityTiming, clamp, ease, mix, stage } from '../data/capabilityGlyphs'

const svgNamespace = 'http://www.w3.org/2000/svg'
const palette = ['blue', 'lilac', 'red', 'gold']
const radius = 1.1
const dotSpacing = 3.7

function appendSvg(parent, tag, attributes) {
  const element = document.createElementNS(svgNamespace, tag)
  for (const [name, value] of Object.entries(attributes)) element.setAttribute(name, value)
  parent.appendChild(element)
  return element
}

function createGlyph(svg, { draw, adaptiveSpacing, exitDuration = capabilityTiming.exit }, index) {
  const measurements = appendSvg(svg, 'g', { visibility: 'hidden' })
  const dots = appendSvg(svg, 'g', {})
  const samples = [draw(0), draw(.5), draw(1)]
  const tracks = samples[0].map(([definition, , fixedCount], trackIndex) => {
    const path = appendSvg(measurements, 'path', { d: definition, fill: 'none' })
    const lengths = samples.map((sample) => {
      path.setAttribute('d', sample[trackIndex][0])
      return path.getTotalLength()
    })
    const activeLengths = lengths.filter((length, sample) => length > 0 && samples[sample][trackIndex][1] > .1)
    const nominalLength = activeLengths.length
      ? activeLengths.reduce((sum, length) => sum + length, 0) / activeLengths.length
      : Math.max(...lengths)
    const startAdjustment = Math.round(lengths[0] / dotSpacing) - lengths[0] / dotSpacing
    const endAdjustment = Math.round(lengths[2] / dotSpacing) - lengths[2] / dotSpacing
    const capacity = Math.ceil(Math.max(...lengths) / dotSpacing + .5) + 1
    const count = adaptiveSpacing ? capacity : fixedCount ?? Math.max(2, Math.round(nominalLength / dotSpacing) + 1)
    const particles = Array.from({ length: count }, (_, dotIndex) => ({
      circle: appendSvg(dots, 'circle', { r: radius, fill: 'currentColor' }),
      accent: (dotIndex + trackIndex * 3 + index) % 4 === 0
        ? (index + Math.floor(dotIndex / 5) + trackIndex) % 4
        : null,
    }))
    return { path, particles, startAdjustment, endAdjustment }
  })

  const overlapDistance = radius * (adaptiveSpacing ? 2.5 : 2.1)
  const preference = matchMedia('(prefers-reduced-motion: reduce)')
  let value = 0
  let target = 0
  let frame = 0

  function render() {
    const paths = draw(value)
    const strength = stage(value, .14, .93) * 100
    const fills = palette.map((color) => strength
      ? `color-mix(in srgb, currentColor, var(--palette-${color}) ${strength}%)`
      : 'currentColor')
    const visible = []

    tracks.forEach(({ path, particles, startAdjustment, endAdjustment }, trackIndex) => {
      const [definition, alpha] = paths[trackIndex]
      path.setAttribute('d', definition)
      const length = path.getTotalLength()
      // Track the current path length so longer hover paths never crowd the resting segments.
      const intervals = adaptiveSpacing
        ? Math.max(1, length / dotSpacing + mix(startAdjustment, endAdjustment, value))
        : particles.length - 1
      particles.forEach(({ circle, accent }, dotIndex) => {
        const { x, y } = path.getPointAtLength(intervals ? length * Math.min(1, dotIndex / intervals) : 0)
        const visibility = adaptiveSpacing ? ease(intervals - dotIndex + 1) : 1
        let opacity = alpha * visibility
        // Suppress doubled dots at intersections without reassigning particles.
        if (opacity > .001) {
          let overlap = 0
          for (const previous of visible) {
            const distance = Math.hypot(x - previous.x, y - previous.y)
            if (distance < overlapDistance) {
              overlap = Math.max(overlap, previous.alpha * (1 - stage(distance, radius * .55, overlapDistance)))
            }
          }
          opacity *= 1 - overlap
          if (opacity > .03) visible.push({ x, y, alpha: opacity })
        }
        circle.setAttribute('cx', x.toFixed(3))
        circle.setAttribute('cy', y.toFixed(3))
        circle.setAttribute('opacity', opacity.toFixed(4))
        if (accent !== null) circle.style.fill = fills[accent]
      })
    })
  }

  function settle() {
    cancelAnimationFrame(frame)
    value = target
    render()
  }

  function handlePreferenceChange() {
    if (preference.matches) settle()
  }

  preference.addEventListener('change', handlePreferenceChange)
  render()
  return {
    set(active) {
      const next = Number(active)
      if (next === target) return
      cancelAnimationFrame(frame)
      target = next
      const from = value
      if (preference.matches || Math.abs(from - next) < .0001) {
        settle()
        return
      }
      const duration = (next ? capabilityTiming.enter : exitDuration) * Math.max(.32, Math.abs(next - from))
      const started = performance.now()
      function tick(now) {
        const progress = clamp((now - started) / duration)
        value = mix(from, next, ease(progress))
        render()
        if (progress < 1) frame = requestAnimationFrame(tick)
      }
      frame = requestAnimationFrame(tick)
    },
    destroy() {
      cancelAnimationFrame(frame)
      preference.removeEventListener('change', handlePreferenceChange)
      measurements.remove()
      dots.remove()
    },
  }
}

export default function CapabilityIcon({ definition, index, automatic = false, replayEnabled = true }) {
  const svg = useRef(null)
  const glyph = useRef(null)
  const hovered = useRef(false)
  const focused = useRef(false)
  const replayTimer = useRef(0)
  const [pressed, setPressed] = useState(false)

  useLayoutEffect(() => {
    const instance = createGlyph(svg.current, definition, index)
    glyph.current = instance
    return () => {
      instance.destroy()
      glyph.current = null
    }
  }, [definition, index])

  useLayoutEffect(() => {
    glyph.current?.set(hovered.current || focused.current || pressed || automatic)
  }, [automatic, pressed])

  useEffect(() => () => clearTimeout(replayTimer.current), [])

  function update({ hover = hovered.current, focus = focused.current, touch = pressed } = {}) {
    hovered.current = hover
    focused.current = focus
    glyph.current?.set(hover || focus || touch || automatic)
  }

  return (
    <button
      className="v4-capability-trigger"
      type="button"
      aria-pressed={pressed}
      onPointerEnter={(event) => { if (event.pointerType !== 'touch') update({ hover: true }) }}
      onPointerLeave={(event) => { if (event.pointerType !== 'touch') update({ hover: false }) }}
      onFocus={(event) => update({ focus: event.currentTarget.matches(':focus-visible') })}
      onBlur={() => {
        clearTimeout(replayTimer.current)
        setPressed(false)
        update({ focus: false, touch: false })
      }}
      onClick={(event) => {
        const touch = event.nativeEvent.pointerType === 'touch' ||
          (event.detail !== 0 && matchMedia('(hover: none)').matches)
        if (touch && (!replayEnabled || !matchMedia('(width < 768px)').matches)) return
        if (touch && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
          clearTimeout(replayTimer.current)
          setPressed(true)
          update({ touch: true, focus: false })
          replayTimer.current = setTimeout(() => setPressed(false), capabilityTiming.enter + capabilityTiming.hold)
        } else if (touch || event.detail === 0) {
          setPressed(!pressed)
          update({ touch: !pressed, focus: false })
        }
      }}
    >
      <svg ref={svg} width="48" height="48" viewBox="0 0 64 64" aria-hidden="true" />
      <span>{definition.name}</span>
    </button>
  )
}
