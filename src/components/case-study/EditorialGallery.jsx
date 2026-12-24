import { useLayoutEffect, useId, useRef, useState, useSyncExternalStore } from 'react'
import previousIcon from '@assets/Icons/Property 1=arrow_left_alt.svg'
import nextIcon from '@assets/Icons/Property 1=arrow_right_alt.svg'
import Icon from '../Icon'
import './EditorialGallery.css'

const pinnedQuery = '(min-width: 64rem) and (min-height: 36rem) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)'

function subscribeToPinnedPreference(onChange) {
  const preference = matchMedia(pinnedQuery)
  preference.addEventListener('change', onChange)
  return () => preference.removeEventListener('change', onChange)
}

function canPin() {
  return matchMedia(pinnedQuery).matches
}

const transitionDuration = 500
const pinnedScrollRatio = 1.65

// Invert the time axis of cubic-bezier(.22, 1, .36, 1) to sample the easing.
function easeOut(time) {
  let low = 0
  let high = 1
  for (let i = 0; i < 12; i++) {
    const t = (low + high) / 2
    const x = 3 * (1 - t) ** 2 * t * 0.22 + 3 * (1 - t) * t ** 2 * 0.36 + t ** 3
    if (x < time) low = t
    else high = t
  }
  return 1 - (1 - (low + high) / 2) ** 3
}

function nearestStop(stops, position) {
  return stops.reduce((closest, stop, index) =>
    Math.abs(stop - position) < Math.abs(stops[closest] - position) ? index : closest, 0)
}

function GalleryTrack({ assets, renderMedia, trackRef, controlled = false, active }) {
  return (
    <ul
      className={controlled ? 'editorial-gallery-track editorial-gallery-track--controlled' : 'editorial-gallery-track'}
      style={controlled ? { '--gallery-count': assets.length } : undefined}
      ref={trackRef}
      role="list"
    >
      {assets.map((asset, slot) => <li key={asset?.id ?? slot}>{renderMedia(asset, active == null || active === slot)}</li>)}
    </ul>
  )
}

function ControlledGallery({ assets, renderMedia, label, layout }) {
  const viewport = useRef(null)
  const track = useRef(null)
  const goTo = useRef(null)
  const viewportId = useId()
  const [navigation, setNavigation] = useState({ stops: [0], active: 0 })

  useLayoutEffect(() => {
    const scroller = viewport.current
    const list = track.current
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    let stops = [0]
    let active = 0
    let target = null
    let frame = 0

    function updateActive() {
      const next = nearestStop(stops, scroller.scrollLeft)
      if (next === active) return
      active = next
      setNavigation({ stops, active })
    }

    function cancel() {
      cancelAnimationFrame(frame)
      frame = 0
      target = null
      delete scroller.dataset.programmaticScroll
    }

    function measure() {
      if (!scroller.clientWidth) return
      const keep = target ?? active
      cancel()
      const end = Math.max(0, scroller.scrollWidth - scroller.clientWidth)
      const first = list.firstElementChild?.getBoundingClientRect().left ?? 0
      stops = Array.from(list.children, (item) => item.getBoundingClientRect().left - first)
        .filter((stop, index, all) => stop <= end + 1 && (!index || stop - all[index - 1] > 1))
        .map((stop) => Math.max(0, Math.min(stop, end)))
      if (!stops.length) stops = [0]
      active = Math.min(keep, stops.length - 1)
      scroller.scrollLeft = stops[active]
      setNavigation({ stops, active })
    }

    goTo.current = (index, relative = false) => {
      const requested = relative ? (target ?? active) + index : index
      const next = Math.max(0, Math.min(requested, stops.length - 1))
      const left = scroller.scrollLeft
      const destination = stops[next]
      cancel()
      if (motion.matches || Math.abs(destination - left) < 1) {
        scroller.scrollLeft = destination
        updateActive()
        return
      }

      target = next
      scroller.dataset.programmaticScroll = ''
      const started = performance.now()
      function animate(now) {
        const time = (now - started) / transitionDuration
        if (time >= 1) {
          scroller.scrollLeft = destination
          cancel()
          updateActive()
          return
        }
        scroller.scrollLeft = left + (destination - left) * easeOut(time)
        updateActive()
        frame = requestAnimationFrame(animate)
      }
      frame = requestAnimationFrame(animate)
    }

    function handleMotionChange() {
      if (target !== null && motion.matches) goTo.current(target)
    }

    const observer = new ResizeObserver(measure)
    observer.observe(scroller)
    observer.observe(list)
    scroller.addEventListener('scroll', updateActive, { passive: true })
    scroller.addEventListener('pointerdown', cancel, { passive: true })
    scroller.addEventListener('wheel', cancel, { passive: true })
    motion.addEventListener('change', handleMotionChange)
    measure()
    return () => {
      observer.disconnect()
      scroller.removeEventListener('scroll', updateActive)
      scroller.removeEventListener('pointerdown', cancel)
      scroller.removeEventListener('wheel', cancel)
      motion.removeEventListener('change', handleMotionChange)
      cancel()
      goTo.current = null
    }
  }, [assets])

  function onKeyDown(event) {
    const arrow = { ArrowLeft: -1, ArrowRight: 1 }[event.key]
    if (arrow) {
      event.preventDefault()
      goTo.current?.(arrow, true)
    } else if (event.key === 'Home' || event.key === 'End') {
      event.preventDefault()
      goTo.current?.(event.key === 'Home' ? 0 : navigation.stops.length - 1)
    }
  }

  const { stops, active } = navigation
  return (
    <div className="editorial-gallery" data-gallery-layout={layout}>
      <div id={viewportId} className="editorial-gallery-viewport editorial-gallery-viewport--controlled"
        ref={viewport} tabIndex={0} role="region" aria-label={label} onKeyDown={onKeyDown}>
        <GalleryTrack assets={assets} renderMedia={renderMedia} trackRef={track} controlled
          active={layout === 'wide' ? active : undefined} />
      </div>
      {stops.length > 1 && (
        <div className="editorial-gallery-controls">
          <div className="editorial-gallery-pagination" role="group" aria-label="Gallery pagination">
            {stops.map((_, index) => (
              <button key={index} type="button" aria-label={`Go to gallery position ${index + 1} of ${stops.length}`}
                aria-current={active === index ? 'step' : undefined} aria-controls={viewportId} onClick={() => goTo.current?.(index)} />
            ))}
          </div>
          <button type="button" className="editorial-gallery-arrow" aria-label="Previous artwork" aria-controls={viewportId}
            disabled={active === 0} onClick={() => goTo.current?.(-1, true)}><Icon src={previousIcon} /></button>
          <button type="button" className="editorial-gallery-arrow" aria-label="Next artwork" aria-controls={viewportId}
            disabled={active === stops.length - 1} onClick={() => goTo.current?.(1, true)}><Icon src={nextIcon} /></button>
        </div>
      )}
    </div>
  )
}

function ScrollGallery({ assets, renderMedia, label, cardAspectRatio }) {
  const region = useRef(null)
  const viewport = useRef(null)
  const track = useRef(null)
  const progress = useRef(null)

  useLayoutEffect(() => {
    const section = region.current
    const scroller = viewport.current
    const artwork = track.current
    const meter = progress.current
    const media = matchMedia(pinnedQuery)
    let travel = 0
    let pinTop = 0
    let frame = 0

    function render() {
      frame = 0
      if (!travel) return
      const position = Math.min(travel, Math.max(0, (pinTop - section.getBoundingClientRect().top) / pinnedScrollRatio))
      artwork.style.transform = `translate3d(${-position}px, 0, 0)`
      meter.value = position / travel
    }

    function schedule() {
      if (travel && !frame) frame = requestAnimationFrame(render)
    }

    function measure() {
      travel = media.matches ? Math.max(0, artwork.scrollWidth - scroller.clientWidth) : 0
      section.style.setProperty('--gallery-travel', `${travel * pinnedScrollRatio}px`)
      if (travel) {
        scroller.scrollLeft = 0
        pinTop = parseFloat(getComputedStyle(scroller.parentElement).top) || 0
        if (frame) cancelAnimationFrame(frame)
        render()
      } else {
        artwork.style.removeProperty('transform')
        meter.value = 0
      }
    }

    const observer = new ResizeObserver(measure)
    observer.observe(scroller)
    media.addEventListener('change', measure)
    window.addEventListener('scroll', schedule, { passive: true })
    measure()
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      media.removeEventListener('change', measure)
      window.removeEventListener('scroll', schedule)
    }
  }, [assets])

  return (
    <div
      className="editorial-gallery editorial-gallery-scroll"
      ref={region}
      data-fit-cards={cardAspectRatio ? '' : undefined}
      style={cardAspectRatio ? { '--pinned-card-aspect-ratio': cardAspectRatio } : undefined}
    >
      <div className="editorial-gallery-sticky">
        <div className="editorial-gallery-viewport" ref={viewport} tabIndex={0} role="region" aria-label={label}>
          <GalleryTrack assets={assets} renderMedia={renderMedia} trackRef={track} />
        </div>
        <progress className="editorial-gallery-progress" ref={progress} max="1" value="0" aria-label="Artwork scroll progress" />
      </div>
    </div>
  )
}

export default function EditorialGallery({ mode = 'grid', assets, renderMedia, label, cardAspectRatio, caption, labels }) {
  const pinned = useSyncExternalStore(subscribeToPinnedPreference, canPin, () => false)
  const renderItem = caption ? (asset, active) => renderMedia(asset?.caption ? { ...asset, caption: undefined } : asset, active) : renderMedia
  let gallery
  if (mode === 'scroll' && pinned) {
    gallery = <ScrollGallery assets={assets} renderMedia={renderItem} label={label} cardAspectRatio={cardAspectRatio} />
  } else if (['carousel', 'scroll', 'wide', 'trio'].includes(mode)) {
    gallery = <ControlledGallery assets={assets} renderMedia={renderItem} label={label} layout={mode} />
  } else {
    gallery = (
      <div className={`grid gap-[var(--spacing-tight-x)] ${mode === 'stack' ? 'grid-cols-1' : 'sm:grid-cols-2'}`}>
        {assets.map((asset, slot) => (
          <div className="min-w-0" key={asset?.id ?? slot}>
            {labels?.[slot] && <p className="mb-2 type-caption">{labels[slot]}</p>}
            {renderItem(asset)}
          </div>
        ))}
      </div>
    )
  }

  if (!caption) return gallery
  return (
    <figure>
      {gallery}
      <figcaption className="mt-4 md:mt-6 type-media-caption text-primary">{caption}</figcaption>
    </figure>
  )
}
