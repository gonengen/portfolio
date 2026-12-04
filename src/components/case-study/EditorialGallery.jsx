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

function GalleryTrack({ assets, renderMedia, trackRef, groupSize = 1 }) {
  const groups = Array.from({ length: Math.ceil(assets.length / groupSize) }, (_, index) =>
    assets.slice(index * groupSize, (index + 1) * groupSize))
  return (
    <ul className={`editorial-gallery-track${groupSize > 1 ? ' editorial-gallery-track-grouped' : ''}`} ref={trackRef} role="list">
      {groups.map((group, slot) => (
        <li key={group[0]?.id ?? slot}>
          {groupSize === 1 ? renderMedia(group[0]) : (
            <div className="editorial-gallery-pair">
              {group.map((asset) => <div key={asset.id}>{renderMedia(asset)}</div>)}
            </div>
          )}
        </li>
      ))}
    </ul>
  )
}

function ControlledGallery({ assets, renderMedia, label, groupSize }) {
  const viewport = useRef(null)
  const track = useRef(null)
  const viewportId = useId()
  const [navigation, setNavigation] = useState({ stops: [0], active: 0 })

  useLayoutEffect(() => {
    const scroller = viewport.current
    let stops = [0]

    function updateActive() {
      const position = scroller.scrollLeft
      const active = stops.reduce((closest, stop, index) =>
        Math.abs(stop - position) < Math.abs(stops[closest] - position) ? index : closest, 0)
      setNavigation((current) => current.stops === stops && current.active === active ? current : { stops, active })
    }

    function measure() {
      const end = Math.max(0, scroller.scrollWidth - scroller.clientWidth)
      stops = [...track.current.children].map((item) => Math.min(end, item.offsetLeft))
        .filter((stop, index, all) => index === 0 || stop - all[index - 1] > 1)
      if (!stops.length) stops = [0]
      if (end && end - stops.at(-1) > 1) stops.push(end)
      updateActive()
    }

    const observer = new ResizeObserver(measure)
    observer.observe(scroller)
    scroller.addEventListener('scroll', updateActive, { passive: true })
    measure()
    return () => {
      observer.disconnect()
      scroller.removeEventListener('scroll', updateActive)
    }
  }, [assets])

  function navigate(index) {
    const behavior = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
    viewport.current.scrollTo({ left: navigation.stops[index], behavior })
  }

  const { stops, active } = navigation
  return (
    <div className="editorial-gallery">
      <div id={viewportId} className="editorial-gallery-viewport" ref={viewport} tabIndex={0} role="region" aria-label={label}>
        <GalleryTrack assets={assets} renderMedia={renderMedia} trackRef={track} groupSize={groupSize} />
      </div>
      {stops.length > 1 && (
        <div className="editorial-gallery-controls">
          <div className="editorial-gallery-pagination" role="group" aria-label="Gallery pagination">
            {stops.map((stop, index) => (
              <button key={stop} type="button" aria-label={`Go to gallery position ${index + 1} of ${stops.length}`}
                aria-current={active === index ? 'step' : undefined} aria-controls={viewportId} onClick={() => navigate(index)} />
            ))}
          </div>
          <button type="button" className="editorial-gallery-arrow" aria-label="Previous artwork" aria-controls={viewportId}
            disabled={active === 0} onClick={() => navigate(active - 1)}><Icon src={previousIcon} /></button>
          <button type="button" className="editorial-gallery-arrow" aria-label="Next artwork" aria-controls={viewportId}
            disabled={active === stops.length - 1} onClick={() => navigate(active + 1)}><Icon src={nextIcon} /></button>
        </div>
      )}
    </div>
  )
}

function ScrollGallery({ assets, renderMedia, label }) {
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
      const position = Math.min(travel, Math.max(0, pinTop - section.getBoundingClientRect().top))
      artwork.style.transform = `translate3d(${-position}px, 0, 0)`
      meter.value = position / travel
    }

    function schedule() {
      if (travel && !frame) frame = requestAnimationFrame(render)
    }

    function measure() {
      travel = media.matches ? Math.max(0, artwork.scrollWidth - scroller.clientWidth) : 0
      section.style.setProperty('--gallery-travel', `${travel}px`)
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
    <div className="editorial-gallery editorial-gallery-scroll" ref={region}>
      <div className="editorial-gallery-sticky">
        <div className="editorial-gallery-viewport" ref={viewport} tabIndex={0} role="region" aria-label={label}>
          <GalleryTrack assets={assets} renderMedia={renderMedia} trackRef={track} />
        </div>
        <progress className="editorial-gallery-progress" ref={progress} max="1" value="0" aria-label="Artwork scroll progress" />
      </div>
    </div>
  )
}

export default function EditorialGallery({ mode = 'grid', assets, renderMedia, label, groupSize }) {
  const pinned = useSyncExternalStore(subscribeToPinnedPreference, canPin, () => false)
  if (mode === 'scroll' && pinned) return <ScrollGallery assets={assets} renderMedia={renderMedia} label={label} />
  if (mode === 'carousel' || mode === 'scroll') {
    return <ControlledGallery assets={assets} renderMedia={renderMedia} label={label} groupSize={groupSize} />
  }

  return (
    <div className={`grid gap-[var(--spacing-tight-x)] ${mode === 'stack' ? 'grid-cols-1' : 'sm:grid-cols-2'}`}>
      {assets.map((asset, slot) => <div className="min-w-0" key={asset?.id ?? slot}>{renderMedia(asset)}</div>)}
    </div>
  )
}
