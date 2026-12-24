import { useState } from 'react'

export default function EditorialComparison({ before, after, caption }) {
  const [position, setPosition] = useState(50)

  function moveDivider(event) {
    const { left, width } = event.currentTarget.getBoundingClientRect()
    setPosition(Math.round(Math.min(1, Math.max(0, (event.clientX - left) / width)) * 100))
  }

  function startDrag(event) {
    if (event.button !== 0) return
    event.preventDefault()
    event.currentTarget.focus({ preventScroll: true })
    event.currentTarget.setPointerCapture(event.pointerId)
    moveDivider(event)
  }

  return (
    <figure data-media-id="robonote-entry-comparison">
      <div
        className="editorial-comparison"
        style={{ aspectRatio: before.aspectRatio, '--comparison-position': `${position}%` }}
      >
        <img src={after.src} alt={after.alt} loading="lazy" />
        <img className="editorial-comparison-before" src={before.src} alt={before.alt} loading="lazy" />
        <div className="editorial-comparison-divider" aria-hidden="true"><span>‹ ›</span></div>
        <input
          type="range"
          min="0"
          max="100"
          value={position}
          aria-label="Compare before and after"
          aria-valuetext={`${position}% of the original experience visible`}
          onChange={(event) => setPosition(event.currentTarget.valueAsNumber)}
          onPointerDown={startDrag}
          onPointerMove={(event) => {
            if (event.currentTarget.hasPointerCapture(event.pointerId)) moveDivider(event)
          }}
        />
      </div>
      {caption && <figcaption className="mt-4 md:mt-6 type-media-caption text-primary">{caption}</figcaption>}
    </figure>
  )
}
