import { useEffect, useRef } from 'react'
import './PerspectivePortrait.css'

const snapAngles = [-90, 0, 90]
const clamp = (value, min, max) => Math.min(max, Math.max(min, value))
const smoothstep = (value) => value * value * (3 - 2 * value)

function scrollAngle(progress) {
  if (progress < .4) return -90 * (1 - smoothstep(progress / .4))
  if (progress <= .6) return 0
  return 90 * smoothstep((progress - .6) / .4)
}

export default function PerspectivePortrait() {
  const trackRef = useRef(null)
  const stageRef = useRef(null)
  const canvasRef = useRef(null)

  useEffect(() => {
    const track = trackRef.current
    const stage = stageRef.current
    const canvas = canvasRef.current
    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')
    let render, loading
    let visible = false
    let disposed = false
    let frame = 0
    let pointer = null
    let position = 0
    let manualAngle = null
    let angle = -90
    let snapping = false
    let renderedAngle, renderedWidth, renderedHeight, renderedRatio
    let scrollPosition = window.scrollY

    function schedule() {
      if (visible && !document.hidden && render && !frame) frame = requestAnimationFrame(draw)
    }

    function draw() {
      frame = 0
      if (!visible || document.hidden) return
      const width = canvas.clientWidth
      const height = canvas.clientHeight
      if (!width || !height) return

      const distance = Math.max(1, track.offsetHeight - stage.offsetHeight)
      const stickyTop = Number.parseFloat(getComputedStyle(stage).top)
      const progress = clamp((stickyTop - track.getBoundingClientRect().top) / distance, 0, 1)
      const target = reducedMotion.matches ? 0 : manualAngle ?? scrollAngle(progress)
      angle = snapping && Math.abs(target - angle) > .04 ? angle + (target - angle) * .22 : target
      const ratio = window.devicePixelRatio
      if (angle !== renderedAngle || width !== renderedWidth || height !== renderedHeight || ratio !== renderedRatio) {
        render(angle, width, height)
        renderedAngle = angle
        renderedWidth = width
        renderedHeight = height
        renderedRatio = ratio
      }
      snapping = angle !== target
      if (snapping) schedule()
    }

    function scroll() {
      if (window.scrollY === scrollPosition) return
      scrollPosition = window.scrollY
      if (pointer === null) {
        manualAngle = null
        snapping = false
      }
      schedule()
    }

    function start(event) {
      if (reducedMotion.matches || pointer !== null || event.button !== 0 || !render) return
      pointer = event.pointerId
      position = event.clientX
      manualAngle = angle
      snapping = false
      canvas.setPointerCapture(pointer)
    }

    function move(event) {
      if (event.pointerId !== pointer) return
      manualAngle = clamp(manualAngle + (event.clientX - position) * .5, -90, 90)
      position = event.clientX
      schedule()
    }

    function stop(event) {
      if (event.pointerId !== pointer) return
      pointer = null
      const snap = snapAngles.find((point) => Math.abs(point - manualAngle) <= 9)
      if (snap !== undefined) {
        manualAngle = snap
        snapping = true
        schedule()
      }
    }

    function preferenceChanged() {
      if (pointer !== null && canvas.hasPointerCapture(pointer)) canvas.releasePointerCapture(pointer)
      pointer = null
      manualAngle = null
      snapping = false
      schedule()
    }

    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (!visible) {
        cancelAnimationFrame(frame)
        frame = 0
        return
      }
      loading ??= import('./portraitRenderer').then(({ createPortraitRenderer }) => {
        if (disposed) return
        render = createPortraitRenderer(canvas)
        schedule()
      }).catch((error) => {
        loading = null
        console.error('Could not load the portrait artwork.', error)
      })
      schedule()
    })
    const resize = new ResizeObserver(schedule)
    intersection.observe(canvas)
    resize.observe(canvas)
    window.addEventListener('scroll', scroll, { passive: true })
    window.addEventListener('resize', schedule, { passive: true })
    document.addEventListener('visibilitychange', schedule)
    reducedMotion.addEventListener('change', preferenceChanged)
    canvas.addEventListener('pointerdown', start)
    canvas.addEventListener('pointermove', move)
    canvas.addEventListener('pointerup', stop)
    canvas.addEventListener('pointercancel', stop)
    canvas.addEventListener('lostpointercapture', stop)

    return () => {
      disposed = true
      cancelAnimationFrame(frame)
      intersection.disconnect()
      resize.disconnect()
      window.removeEventListener('scroll', scroll)
      window.removeEventListener('resize', schedule)
      document.removeEventListener('visibilitychange', schedule)
      reducedMotion.removeEventListener('change', preferenceChanged)
      canvas.removeEventListener('pointerdown', start)
      canvas.removeEventListener('pointermove', move)
      canvas.removeEventListener('pointerup', stop)
      canvas.removeEventListener('pointercancel', stop)
      canvas.removeEventListener('lostpointercapture', stop)
    }
  }, [])

  return (
    <section className="perspective-portrait" ref={trackRef} aria-label="Portrait artwork">
      <div className="perspective-portrait-stage" ref={stageRef}>
        <canvas ref={canvasRef} role="img" aria-label="Portrait of Gonen Maatuk formed from colored asterisks" />
      </div>
    </section>
  )
}
