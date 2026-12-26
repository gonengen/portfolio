import { useEffect, useRef } from 'react'
import { createField, drawReveal } from './hiddenGalleryField'

const accentTokens = ['--palette-blue', '--palette-lilac', '--palette-red', '--palette-green']
const desktopReveal = {
  radius: 120,
  magnification: .60,
  ripple: .22,
  dotLimit: .82,
  energyGain: 2.6,
  energyRise: 30,
}
const mobileReveal = {
  radius: 32,
  magnification: .30,
  ripple: .11,
  dotLimit: .55,
  energyGain: 1.8,
  energyRise: 45,
}
let artworkRequest

function getArtworkMaps() {
  artworkRequest ??= import('./artworkDensity.json').then(({ default: artwork }) =>
    artwork.map(({ density }) => Uint8Array.from(atob(density), (character) => character.charCodeAt(0)))
  )
  return artworkRequest
}

export default function HiddenGallery({ paused }) {
  const canvasRef = useRef(null)
  const lastColor = useRef(-1)
  const orderRef = useRef(null)

  useEffect(() => {
    if (paused) return
    const canvas = canvasRef.current
    const hero = canvas.parentElement
    const context = canvas.getContext('2d')
    if (!context) return

    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')
    const compact = matchMedia('(width < 768px)')
    const root = document.documentElement
    const events = new AbortController()
    const options = { passive: true, signal: events.signal }
    let order
    let maps
    let field
    let width = 0
    let height = 0
    let dpr = 1
    let reveal = desktopReveal
    let ink = ''
    let frame = 0
    let lastFrame = 0
    let active = false
    let opacity = 0
    let energy = 0
    let phase = 0
    let x = 0
    let y = 0
    let targetX = 0
    let targetY = 0
    let touch = null

    function schedule() {
      if (!frame) frame = requestAnimationFrame(render)
    }

    function clear() {
      context.setTransform(1, 0, 0, 1, 0, 0)
      context.clearRect(0, 0, canvas.width, canvas.height)
    }

    function readInk() {
      const token = accentTokens[lastColor.current]
      ink = token
        ? getComputedStyle(hero).getPropertyValue(token).trim()
        : root.dataset.theme === 'dark' ? '#FFFFFF' : '#000000'
      if (active || opacity > 0) schedule()
    }

    function measure() {
      const bounds = hero.getBoundingClientRect()
      if (width !== bounds.width || height !== bounds.height) {
        width = bounds.width
        height = bounds.height
        field = undefined
      }
      dpr = Math.min(2, window.devicePixelRatio || 1)
      const pixelWidth = Math.round(width * dpr)
      const pixelHeight = Math.round(height * dpr)
      if (canvas.width !== pixelWidth) canvas.width = pixelWidth
      if (canvas.height !== pixelHeight) canvas.height = pixelHeight
      if (active || opacity > 0) schedule()
    }

    function render(now) {
      frame = 0
      const dt = lastFrame ? Math.min(48, now - lastFrame) : 16
      lastFrame = now
      const reduced = reducedMotion.matches
      const follow = reduced ? 1 : 1 - Math.exp(-dt / 38)
      const fade = reduced ? 1 : 1 - Math.exp(-dt / (active ? 80 : 125))
      const dx = (targetX - x) * follow
      const dy = (targetY - y) * follow
      x += dx
      y += dy
      const targetOpacity = Number(active)
      opacity += (targetOpacity - opacity) * fade
      const targetEnergy = active && !reduced ? Math.min(1, Math.hypot(dx, dy) / Math.max(dt, 1) * reveal.energyGain) : 0
      energy += (targetEnergy - energy) * (1 - Math.exp(-dt / (targetEnergy > energy ? reveal.energyRise : 230)))
      phase += dt / 1000
      clear()
      if (opacity > .003 && width && height && maps) {
        field ??= createField(width, height, order.length)
        context.setTransform(dpr, 0, 0, dpr, 0, 0)
        context.fillStyle = ink
        drawReveal(context, field, maps, order, x, y, reveal, phase, energy, opacity, reduced)
      }
      if (Math.abs(x - targetX) + Math.abs(y - targetY) > .12 ||
        Math.abs(opacity - targetOpacity) > .003 || (!reduced && active && energy > .015)) {
        schedule()
      } else {
        opacity = targetOpacity
        lastFrame = 0
      }
    }

    function move(point, bounds = hero.getBoundingClientRect()) {
      targetX = point.clientX - bounds.left
      targetY = point.clientY - bounds.top
      schedule()
    }

    function shuffle() {
      // Sattolo shuffle: every artwork moves away from its previous tile.
      for (let i = order.length - 1; i > 0; i--) {
        const other = Math.floor(Math.random() * i)
        const previous = order[i]
        order[i] = order[other]
        order[other] = previous
      }
    }

    function begin(point, isTouch) {
      reveal = isTouch || compact.matches ? mobileReveal : desktopReveal
      if (order) shuffle()
      const colorCount = accentTokens.length + 1
      lastColor.current = lastColor.current < 0
        ? Math.floor(Math.random() * colorCount)
        : (lastColor.current + 1 + Math.floor(Math.random() * (colorCount - 1))) % colorCount
      active = true
      readInk()
      move(point)
      x = targetX
      y = targetY
      energy = reducedMotion.matches ? 0 : 1
      phase = 0
    }

    function stop() {
      active = false
      schedule()
    }

    function moveTouch(point) {
      const bounds = hero.getBoundingClientRect()
      active = point.clientX >= bounds.left && point.clientX <= bounds.right &&
        point.clientY >= bounds.top && point.clientY <= bounds.bottom
      move(point, bounds)
    }

    hero.addEventListener('pointerenter', (event) => {
      if (event.pointerType !== 'touch' && !touch) begin(event, false)
    }, options)
    hero.addEventListener('pointermove', (event) => {
      if (event.pointerType === 'touch' || touch) return
      if (active) move(event)
      else begin(event, false)
    }, options)
    hero.addEventListener('pointerleave', (event) => {
      if (event.pointerType !== 'touch' && !touch) stop()
    }, options)
    // Passive touch events continue during native scrolling and never capture gestures.
    hero.addEventListener('touchstart', (event) => {
      if (event.touches.length !== 1) {
        touch = null
        stop()
        return
      }
      touch = event.changedTouches[0]
      if (touch) begin(touch, true)
    }, options)
    hero.addEventListener('touchmove', (event) => {
      if (!touch) return
      const point = Array.from(event.touches).find(({ identifier }) => identifier === touch.identifier)
      if (point) {
        touch = point
        moveTouch(point)
      }
    }, options)
    function finishTouch(event) {
      if (!touch || !Array.from(event.changedTouches).some(({ identifier }) => identifier === touch.identifier)) return
      touch = null
      stop()
    }
    hero.addEventListener('touchend', finishTouch, options)
    hero.addEventListener('touchcancel', finishTouch, options)
    window.addEventListener('scroll', () => { if (touch) moveTouch(touch) }, options)
    window.addEventListener('resize', measure, options)
    window.addEventListener('blur', () => { touch = null; stop() }, options)
    reducedMotion.addEventListener('change', schedule, options)
    const observer = new ResizeObserver(measure)
    observer.observe(hero)
    const themeObserver = new MutationObserver(readInk)
    themeObserver.observe(root, { attributes: true, attributeFilter: ['data-theme'] })
    measure()
    getArtworkMaps().then((loaded) => {
      if (events.signal.aborted) return
      maps = loaded
      order = orderRef.current ??= Array.from({ length: maps.length }, (_, index) => index)
      if (active) {
        shuffle()
        schedule()
      }
    }).catch((error) => {
      if (!events.signal.aborted) console.error('Unable to load the hidden gallery.', error)
    })

    return () => {
      events.abort()
      observer.disconnect()
      themeObserver.disconnect()
      cancelAnimationFrame(frame)
      clear()
    }
  }, [paused])

  return <canvas className="v4-hidden-gallery" ref={canvasRef} aria-hidden="true" />
}
