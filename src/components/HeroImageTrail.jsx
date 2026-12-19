import { useEffect, useRef } from 'react'

const assets = Object.values(import.meta.glob('../../assets/home-v4/cursor-trail/*.webp', {
  eager: true,
  import: 'default',
  query: '?url',
}))
const pointerDistance = 80
const activeLimit = 7
const outgoingLimit = 3
const entrance = 180
const hold = 650
const exit = 400
const duration = entrance + hold + exit
const fadeEasing = 'cubic-bezier(0.42, 0, 0.58, 1)'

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

export default function HeroImageTrail() {
  const layerRef = useRef(null)

  useEffect(() => {
    const layer = layerRef.current
    const canvas = layer.parentElement
    const preference = matchMedia('(min-width: 48rem) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)')
    const pool = Array.from({ length: activeLimit + outgoingLimit }, () => new Image(160, 160))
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

    function resetPointer() {
      lastPosition = undefined
      distance = 0
    }

    function observeFinish(entry, animation) {
      entry.animation = animation
      animation.onfinish = () => {
        if (!outgoing.delete(entry)) active.splice(active.indexOf(entry), 1)
        entry.image.remove()
        animation.cancel()
        if (pending.length) schedule()
      }
    }

    function retireOldest() {
      const oldest = active.shift()
      outgoing.add(oldest)

      // A natural exit already in flight can complete at its original pace.
      if (oldest.animation.currentTime >= entrance + hold) return
      const { opacity } = getComputedStyle(oldest.image)
      oldest.animation.onfinish = null
      oldest.animation.cancel()
      observeFinish(oldest, oldest.image.animate([
        { opacity },
        { opacity: 0 },
      ], { duration: exit, easing: fadeEasing, fill: 'both' }))
    }

    function place(position) {
      if (!order.length) order = shuffle(sources, lastSource)
      lastSource = order.shift()
      const image = pool.find((candidate) => !candidate.parentNode)
      image.src = lastSource
      image.alt = ''
      image.style.left = `${position.x}px`
      image.style.top = `${position.y}px`
      layer.append(image)
      const entry = { image }
      active.push(entry)
      observeFinish(entry, image.animate([
        { opacity: 0, easing: fadeEasing },
        { opacity: 1, offset: entrance / duration },
        { opacity: 1, offset: (entrance + hold) / duration, easing: fadeEasing },
        { opacity: 0 },
      ], { duration, fill: 'both' }))
    }

    function renderFrame(now) {
      frame = 0
      let bounds

      // Expire placements that could no longer feel connected to cursor movement.
      if (now - latestPlacement > entrance) pending.length = 0

      for (const sample of samples.splice(0)) {
        if (!sample) {
          resetPointer()
          continue
        }
        const { clientX: x, clientY: y } = sample
        if (lastPosition) {
          const dx = x - lastPosition.x
          const dy = y - lastPosition.y
          const length = Math.hypot(dx, dy)
          for (let step = pointerDistance - distance; step <= length; step += pointerDistance) {
            bounds ??= canvas.getBoundingClientRect()
            latestPlacement = now
            pending.push({
              x: lastPosition.x + dx * step / length - bounds.left,
              y: lastPosition.y + dy * step / length - bounds.top,
            })
            // Under sustained overload, keep the newest contiguous run of positions.
            if (pending.length > activeLimit) pending.shift()
          }
          distance = (distance + length) % pointerDistance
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

    function move(event) {
      if (!sources.length || event.pointerType === 'touch') return
      const coalesced = event.getCoalescedEvents?.()
      if (coalesced?.length) samples.push(...coalesced)
      else samples.push(event)
      schedule()
    }

    function leave() {
      samples.push(null)
      schedule()
    }

    function stop() {
      cancelAnimationFrame(frame)
      frame = 0
      samples.length = 0
      pending.length = 0
      resetPointer()
      canvas.removeEventListener('pointermove', move)
      canvas.removeEventListener('pointerleave', leave)
      for (const { image, animation } of [...active.splice(0), ...outgoing]) {
        animation.onfinish = null
        animation.cancel()
        image.remove()
      }
      outgoing.clear()
    }

    function update() {
      const next = visible && preference.matches && !document.hidden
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
      canvas.addEventListener('pointermove', move, { passive: true })
      canvas.addEventListener('pointerleave', leave)
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      update()
    })
    observer.observe(canvas)
    preference.addEventListener('change', update)
    document.addEventListener('visibilitychange', update)

    return () => {
      disposed = true
      observer.disconnect()
      preference.removeEventListener('change', update)
      document.removeEventListener('visibilitychange', update)
      stop()
    }
  }, [])

  return <div className="v4-hero-trail" ref={layerRef} aria-hidden="true" />
}
