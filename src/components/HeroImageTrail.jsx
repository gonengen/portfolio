import { useEffect, useRef } from 'react'

const assets = Object.values(import.meta.glob('../../assets/home-v4/cursor-trail/*.webp', {
  eager: true,
  import: 'default',
  query: '?url',
}))
const pointerDistance = 80
const touchDistance = 56
const placementMaxAge = 300
const activeLimit = 9
const outgoingLimit = 3
const entrance = 450
const hold = 100
const exit = 800
const easing = 'cubic-bezier(0.65, 0, 0.35, 1)'

const fadeStart = entrance + hold
const duration = fadeStart + exit

function lifecycle(property, initial, resting, final) {
  return [
    { [property]: initial, easing },
    { [property]: resting, offset: entrance / duration },
    { [property]: resting, offset: fadeStart / duration, easing },
    { [property]: final },
  ]
}

function createTile() {
  const anchor = document.createElement('div')
  const fade = document.createElement('div')
  const rotor = document.createElement('div')
  anchor.className = 'v4-hero-trail-anchor'
  fade.className = 'v4-hero-trail-fade'
  rotor.className = 'v4-hero-trail-rotor'
  const faces = [new Image(160, 160), new Image(160, 160)]
  for (const image of faces) image.alt = ''
  rotor.append(...faces)
  fade.append(rotor)
  anchor.append(fade)
  return { anchor, fade, rotor, faces }
}

function shuffle(sources, previous) {
  const order = [...sources]
  for (let index = order.length - 1; index > 0; index--) {
    const other = Math.floor(Math.random() * (index + 1))
    ;[order[index], order[other]] = [order[other], order[index]]
  }
  if (order.length > 1 && order[0] === previous) {
    ;[order[0], order[1]] = [order[1], order[0]]
  }
  return order
}

export default function HeroImageTrail({ paused }) {
  const layerRef = useRef(null)
  const pausedRef = useRef(paused)
  const updateRef = useRef(null)

  useEffect(() => {
    pausedRef.current = paused
    updateRef.current?.()
  }, [paused])

  useEffect(() => {
    const layer = layerRef.current
    const canvas = layer.parentElement
    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')
    const hover = matchMedia('(min-width: 48rem) and (hover: hover) and (pointer: fine)')
    const touch = matchMedia('(any-pointer: coarse)')
    const pool = Array.from({ length: activeLimit + outgoingLimit }, createTile)
    const active = []
    const outgoing = new Set()
    const samples = []
    const pending = []
    let frame = 0
    let latestPlacement = -Infinity
    let preload
    let sources = []
    let order = []
    let lastSource
    let lastPosition
    let distance = 0
    let visible = false
    let enabled = false
    let disposed = false
    let sequenceIndex = 0
    let touchPointer = null

    function resetPointer() {
      lastPosition = undefined
      distance = 0
    }

    function observeFinish(entry, animation) {
      entry.animation = animation
      animation.onfinish = () => {
        if (!outgoing.delete(entry)) active.splice(active.indexOf(entry), 1)
        entry.anchor.remove()
        animation.cancel()
        entry.rotation.cancel()
        if (pending.length) schedule()
      }
    }

    function retireOldest() {
      const oldest = active.shift()
      outgoing.add(oldest)

      // A natural exit already in flight can complete at its original pace.
      if (oldest.animation.currentTime >= fadeStart) return
      const { opacity } = getComputedStyle(oldest.fade)
      const matrix = new DOMMatrixReadOnly(getComputedStyle(oldest.rotor).transform)
      const currentAngle = Math.min(oldest.angle, Math.max(0, Math.atan2(matrix.m31, matrix.m11) * 180 / Math.PI))
      const timing = { duration: exit, easing, fill: 'both' }
      oldest.rotation.cancel()
      oldest.rotation = oldest.rotor.animate([
        { transform: `rotateY(${currentAngle}deg)` },
        { transform: `rotateY(-${oldest.angle}deg)` },
      ], timing)
      oldest.animation.onfinish = null
      oldest.animation.cancel()
      observeFinish(oldest, oldest.fade.animate([
        { opacity },
        { opacity: 0 },
      ], timing))
    }

    function place(position) {
      if (!order.length) order = shuffle(sources, lastSource)
      lastSource = order.shift()
      const tile = pool.find(({ anchor }) => !anchor.parentNode)
      const { anchor, fade, faces } = tile
      anchor.toggleAttribute('data-touch', position.isTouch)
      for (const face of faces) face.src = lastSource
      anchor.style.left = `${position.x}px`
      anchor.style.top = `${position.y}px`
      layer.append(anchor)
      const angle = (sequenceIndex + 1) * 20
      sequenceIndex = (sequenceIndex + 1) % activeLimit
      const timing = { duration, fill: 'both' }
      const rotation = tile.rotor.animate(lifecycle(
        'transform', `rotateY(${angle}deg)`, 'rotateY(0deg)', `rotateY(-${angle}deg)`,
      ), timing)
      const entry = { ...tile, angle, rotation }
      active.push(entry)
      observeFinish(entry, fade.animate(lifecycle('opacity', 0, 1, 0), timing))
    }

    function renderFrame(now) {
      frame = 0
      let bounds

      // Expire placements that could no longer feel connected to cursor movement.
      if (now - latestPlacement > placementMaxAge) pending.length = 0

      for (const sample of samples.splice(0)) {
        if (!sample) {
          resetPointer()
          continue
        }
        const { clientX: x, clientY: y, pointerType } = sample
        const isTouch = pointerType === 'touch'
        const spacing = isTouch ? touchDistance : pointerDistance
        if (isTouch) {
          bounds ??= canvas.getBoundingClientRect()
          if (x < bounds.left || x > bounds.right || y < bounds.top || y > bounds.bottom) {
            resetPointer()
            continue
          }
        }
        if (lastPosition) {
          const dx = x - lastPosition.x
          const dy = y - lastPosition.y
          const length = Math.hypot(dx, dy)
          for (let step = spacing - distance; step <= length; step += spacing) {
            bounds ??= canvas.getBoundingClientRect()
            latestPlacement = now
            pending.push({
              x: lastPosition.x + dx * step / length - bounds.left,
              y: lastPosition.y + dy * step / length - bounds.top,
              isTouch,
            })
            // Under sustained overload, keep the newest contiguous run of positions.
            if (pending.length > activeLimit) pending.shift()
          }
          distance = (distance + length) % spacing
        }
        lastPosition = { x, y }
      }

      while (pending.length) {
        if (active.length === activeLimit) {
          if (outgoing.size === outgoingLimit) break
          retireOldest()
        }
        place(pending.shift())
      }
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(renderFrame)
    }

    function resetGesture() {
      samples.length = 0
      pending.length = 0
      resetPointer()
    }

    function startTouch(event) {
      if (event.pointerType !== 'touch') return
      resetGesture()
      touchPointer = event.isPrimary ? event.pointerId : null
      if (touchPointer !== null) {
        lastPosition = { x: event.clientX, y: event.clientY }
      }
    }

    function finishTouch(event) {
      if (event.pointerId !== touchPointer) return
      touchPointer = null
      resetGesture()
    }

    function move(event) {
      if (!sources.length) return
      if (event.pointerType === 'touch' ? event.pointerId !== touchPointer : !hover.matches || touchPointer !== null) return

      const coalesced = event.getCoalescedEvents?.()
      if (coalesced?.length) samples.push(...coalesced)
      else samples.push(event)
      schedule()
    }

    function leave(event) {
      if (event.pointerType === 'touch') {
        finishTouch(event)
        return
      }
      if (touchPointer === null) {
        samples.push(null)
        schedule()
      }
    }

    function stop() {
      cancelAnimationFrame(frame)
      frame = 0
      touchPointer = null
      resetGesture()
      canvas.removeEventListener('pointerdown', startTouch)
      window.removeEventListener('pointerup', finishTouch)
      window.removeEventListener('pointercancel', finishTouch)
      canvas.removeEventListener('pointermove', move)
      canvas.removeEventListener('pointerleave', leave)
      for (const { anchor, animation, rotation } of [...active.splice(0), ...outgoing]) {
        animation.onfinish = null
        animation.cancel()
        if (rotation) {
          rotation.onfinish = null
          rotation.cancel()
        }
        anchor.remove()
      }
      outgoing.clear()
    }

    function update() {
      const next = visible && !pausedRef.current && !reducedMotion.matches && !document.hidden
        && (hover.matches || touch.matches || navigator.maxTouchPoints > 0)
      if (next === enabled) return
      enabled = next
      if (!enabled) {
        stop()
        return
      }

      preload ??= Promise.allSettled(assets.map(async (src) => {
        const image = new Image()
        image.fetchPriority = 'low'
        image.src = src
        await image.decode()
        return src
      })).then((results) => {
        if (!disposed) sources = results.flatMap((result) => result.status === 'fulfilled' ? [result.value] : [])
      })
      canvas.addEventListener('pointerdown', startTouch, { passive: true })
      window.addEventListener('pointerup', finishTouch, { passive: true })
      window.addEventListener('pointercancel', finishTouch, { passive: true })
      canvas.addEventListener('pointermove', move, { passive: true })
      canvas.addEventListener('pointerleave', leave)
    }

    updateRef.current = update
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      update()
    })
    observer.observe(canvas)
    for (const query of [reducedMotion, hover, touch]) query.addEventListener('change', update)
    document.addEventListener('visibilitychange', update)

    return () => {
      disposed = true
      updateRef.current = null
      observer.disconnect()
      for (const query of [reducedMotion, hover, touch]) query.removeEventListener('change', update)
      document.removeEventListener('visibilitychange', update)
      stop()
    }
  }, [])

  return <div className="v4-hero-trail" ref={layerRef} aria-hidden="true" />
}
