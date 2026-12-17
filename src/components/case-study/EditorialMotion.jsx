import { useEffect, useRef, useState } from 'react'

const reducedMotionQuery = '(prefers-reduced-motion: reduce)'

export default function EditorialMotion({ asset, active = true, priority = false }) {
  const frame = useRef(null)
  const layer = useRef(null)
  const [ready, setReady] = useState(false)
  const [failed, setFailed] = useState(false)
  const [posterFailed, setPosterFailed] = useState(false)
  const { src, type, poster, alt } = asset
  const minimumVisibility = asset.minimumVisibility ?? 0

  useEffect(() => {
    if (!src || failed || !active) return

    const target = frame.current
    const container = layer.current
    const preference = matchMedia(reducedMotionQuery)
    const video = type === 'video' ? container : null
    const request = new AbortController()
    let visible = false
    let started = false
    let loaded = false
    let player

    function updatePlayback() {
      if (!loaded) return

      if (preference.matches) {
        if (video) {
          video.pause()
          setReady(!poster)
        } else if (poster) {
          player.pause()
          setReady(false)
        } else {
          player.goToAndStop(Math.floor(player.totalFrames * 0.4), true)
        }
      } else if (visible) {
        if (video) {
          video.play().then(() => {
            if (!request.signal.aborted && visible && !preference.matches) setReady(true)
          }).catch((error) => {
            if (!request.signal.aborted && error.name !== 'AbortError') setFailed(true)
          })
        } else {
          player.play()
          setReady(true)
        }
      } else {
        if (video) video.pause()
        else player.pause()
      }
    }

    function handleReady() {
      loaded = true
      updatePlayback()
      if (!video && (!poster || !preference.matches)) setReady(true)
    }

    function handleFailure() {
      if (!request.signal.aborted) setFailed(true)
    }

    async function start() {
      if (started || !visible || (preference.matches && poster)) return
      started = true

      if (video) {
        video.addEventListener('loadeddata', handleReady, { once: true })
        video.addEventListener('error', handleFailure)
        video.preload = 'auto'
        video.src = src
        return
      }

      try {
        const [{ default: lottie }, animationData] = await Promise.all([
          import('lottie-web/build/player/lottie_light'),
          fetch(src, { signal: request.signal }).then((response) => {
            if (!response.ok) throw new Error(`HTTP ${response.status}`)
            return response.json()
          }),
        ])
        if (animationData.fonts?.list.some((font) => font.fFamily === 'Funnel Display')) {
          const weights = { Light: 300, Regular: 400, Medium: 500, SemiBold: 600 }
          const families = animationData.fonts.list.filter((font) => font.fFamily === 'Funnel Display')
          await Promise.all([...new Set(families.map((font) => weights[font.fStyle] ?? 400))]
            .map((weight) => document.fonts.load(`${weight} 1rem "Funnel Display"`)))
        }
        if (request.signal.aborted) return
        player = lottie.loadAnimation({
          container,
          animationData,
          renderer: 'svg',
          loop: true,
          autoplay: false,
        })
        player.addEventListener('DOMLoaded', handleReady)
        player.addEventListener('data_failed', handleFailure)
        player.addEventListener('error', handleFailure)
      } catch (error) {
        if (!request.signal.aborted) console.warn('Unable to load case-study media', asset.canonical, error)
        handleFailure()
      }
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && entry.intersectionRatio >= minimumVisibility
      start()
      updatePlayback()
    }, { threshold: minimumVisibility })

    function handlePreferenceChange() {
      start()
      updatePlayback()
    }

    observer.observe(target)
    preference.addEventListener('change', handlePreferenceChange)
    return () => {
      request.abort()
      observer.disconnect()
      preference.removeEventListener('change', handlePreferenceChange)
      player?.destroy()
      if (video) {
        video.removeEventListener('loadeddata', handleReady)
        video.removeEventListener('error', handleFailure)
        video.pause()
        video.removeAttribute('src')
        video.load()
      }
    }
  }, [src, type, poster, asset.canonical, failed, minimumVisibility, active])

  const layerClass = `absolute inset-0 size-full object-contain ${active && ready && !failed ? 'visible' : 'invisible'}`

  return (
    <div ref={frame} className="editorial-placeholder relative w-full" style={{ aspectRatio: asset.aspectRatio }} role="img" aria-label={alt}>
      {poster && !posterFailed && (
        <img src={poster} alt="" loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : undefined} onError={() => setPosterFailed(true)} className="size-full object-contain" />
      )}
      {type === 'video' ? (
        <video ref={layer} className={layerClass} muted loop playsInline preload="none" aria-hidden="true" />
      ) : (
        <div ref={layer} className={layerClass} aria-hidden="true" />
      )}
    </div>
  )
}
