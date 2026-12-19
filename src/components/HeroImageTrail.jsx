import { useEffect, useRef } from 'react'

const assets = Object.values(import.meta.glob('../../assets/home-v4/cursor-trail/*.webp', {
  eager: true,
  import: 'default',
  query: '?url',
}))
const pointerDistance = 80
const poolSize = 7
const entrance = 120
const hold = 650
const exit = 280
const recycleExit = 90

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
    const pool = Array.from({ length: poolSize }, () => new Image(160, 160))
    const active = []
    let preload
    let sources = []
    let order = []
    let lastSource
    let lastPosition
    let distance = 0
    let pending
    let visible = false
    let enabled = false
    let disposed = false

    function resetPointer() {
      lastPosition = undefined
      pending = undefined
      distance = 0
    }

    function observeFinish(entry, animation) {
      entry.animation = animation
      animation.onfinish = () => {
        active.splice(active.indexOf(entry), 1)
        entry.image.remove()
        animation.cancel()
        if (enabled && pending) {
          const position = pending
          pending = undefined
          place(position)
        }
      }
    }

    function place(position) {
      if (active.length === poolSize) {
        pending = position
        const oldest = active[0]
        if (oldest.recycling) return
        oldest.recycling = true

        const { opacity } = getComputedStyle(oldest.image)
        oldest.animation.onfinish = null
        oldest.animation.cancel()
        observeFinish(oldest, oldest.image.animate([
          { opacity },
          { opacity: 0 },
        ], { duration: recycleExit, easing: 'ease-in-out' }))
        return
      }

      if (!order.length) order = shuffle(sources, lastSource)
      lastSource = order.shift()
      const image = pool.find((candidate) => !candidate.parentNode)
      image.src = lastSource
      image.alt = ''
      image.style.left = `${position.x}px`
      image.style.top = `${position.y}px`
      layer.append(image)
      const duration = entrance + hold + exit
      const entry = { image }
      active.push(entry)
      observeFinish(entry, image.animate([
        { opacity: 0, easing: 'ease-out' },
        { opacity: 1, offset: entrance / duration },
        { opacity: 1, offset: (entrance + hold) / duration, easing: 'ease-in-out' },
        { opacity: 0 },
      ], { duration }))
    }

    function move(event) {
      if (!sources.length || event.pointerType === 'touch') return
      const coalesced = event.getCoalescedEvents?.()
      const samples = coalesced?.length ? coalesced : [event]
      let bounds

      for (const { clientX: x, clientY: y } of samples) {
        if (lastPosition) {
          const dx = x - lastPosition.x
          const dy = y - lastPosition.y
          const length = Math.hypot(dx, dy)
          for (let step = pointerDistance - distance; step <= length; step += pointerDistance) {
            bounds ??= canvas.getBoundingClientRect()
            place({
              x: lastPosition.x + dx * step / length - bounds.left,
              y: lastPosition.y + dy * step / length - bounds.top,
            })
          }
          distance = (distance + length) % pointerDistance
        }
        lastPosition = { x, y }
      }
    }

    function stop() {
      resetPointer()
      canvas.removeEventListener('pointermove', move)
      canvas.removeEventListener('pointerleave', resetPointer)
      for (const { image, animation } of active.splice(0)) {
        animation.onfinish = null
        animation.cancel()
        image.remove()
      }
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
      canvas.addEventListener('pointerleave', resetPointer)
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
