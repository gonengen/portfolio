import { useEffect, useRef } from 'react'

const assets = Object.values(import.meta.glob('../../assets/home-v4/cursor-trail/*.webp', {
  eager: true,
  import: 'default',
  query: '?url',
}))
const pointerDistance = 100
const poolSize = 7
const entrance = 200
const hold = 1200
const exit = 600
const recycleExit = 150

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

        const { opacity, transform } = getComputedStyle(oldest.image)
        oldest.animation.onfinish = null
        oldest.animation.cancel()
        observeFinish(oldest, oldest.image.animate([
          { opacity, transform },
          { opacity: 0, transform: 'scale(.95)' },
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
        { opacity: 0, transform: 'scale(.95)', easing: 'ease-out' },
        { opacity: 1, transform: 'scale(1)', offset: entrance / duration },
        { opacity: 1, transform: 'scale(1)', offset: (entrance + hold) / duration, easing: 'ease-in-out' },
        { opacity: 0, transform: 'scale(.95)' },
      ], { duration }))
    }

    function move(event) {
      if (!sources.length || event.pointerType === 'touch') return
      const position = { x: event.clientX, y: event.clientY }
      if (lastPosition) distance += Math.hypot(position.x - lastPosition.x, position.y - lastPosition.y)
      lastPosition = position
      if (distance < pointerDistance) return

      distance %= pointerDistance
      const bounds = canvas.getBoundingClientRect()
      place({ x: position.x - bounds.left, y: position.y - bounds.top })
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
