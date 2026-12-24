import { useEffect, useRef, useState } from 'react'
import '../SiteActionUnderline.css'
import './EditorialContents.css'

export default function EditorialContents({ items, children, scrollTriggered = false, smooth = false }) {
  const narrative = useRef(null)
  const navigation = useRef(null)
  const links = useRef(null)
  const scrollTarget = useRef(null)
  const [visible, setVisible] = useState(!scrollTriggered)
  const [active, setActive] = useState(items[0][1])

  useEffect(() => {
    const container = narrative.current
    const nav = navigation.current
    const header = document.getElementById('site-nav')
    const targets = items.flatMap(([, anchor, ...group]) =>
      [anchor, ...group].map((id) => [document.getElementById(id), anchor]))
    let frame = 0

    function update() {
      frame = 0
      const headerBottom = Math.max(0, header?.getBoundingClientRect().bottom ?? 0)
      const readingEdge = headerBottom + nav.offsetHeight + 28
      if (scrollTriggered) {
        const bounds = container.getBoundingClientRect()
        setVisible(bounds.top <= readingEdge && bounds.bottom > headerBottom + nav.offsetHeight)
      }
      let current = items[0][1]
      targets.forEach(([target, anchor]) => {
        if (target?.getBoundingClientRect().top <= readingEdge) current = anchor
      })
      setActive(scrollTarget.current ?? current)
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update)
    }

    function measure() {
      container.style.setProperty('--contents-header-height', `${header?.offsetHeight ?? 0}px`)
      container.style.setProperty('--contents-height', `${nav.offsetHeight}px`)
      schedule()
    }

    const resize = new ResizeObserver(measure)
    resize.observe(nav)
    resize.observe(container)
    if (header) resize.observe(header)
    function finishScroll() {
      scrollTarget.current = null
      schedule()
    }

    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('scrollend', finishScroll)
    header?.addEventListener('transitionend', schedule)
    measure()

    // The route mounts after the browser's initial fragment lookup.
    const initialAnchor = window.location.hash.slice(1)
    const initialTarget = document.getElementById(initialAnchor)
    const fragmentFrame = initialTarget && (container.contains(initialTarget) || targets.some(([target]) => target === initialTarget))
      ? requestAnimationFrame(() => {
        const top = initialTarget.getBoundingClientRect().top + window.scrollY - nav.offsetHeight - 24
        window.scrollTo({ top, behavior: 'instant' })
      })
      : 0

    return () => {
      resize.disconnect()
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('scrollend', finishScroll)
      header?.removeEventListener('transitionend', schedule)
      cancelAnimationFrame(frame)
      cancelAnimationFrame(fragmentFrame)
    }
  }, [items, scrollTriggered])

  useEffect(() => {
    const row = links.current
    const current = row.querySelector('[aria-current]')
    if (!current || row.scrollWidth <= row.clientWidth) return
    const bounds = row.getBoundingClientRect()
    const link = current.getBoundingClientRect()
    if (link.left < bounds.left || link.right > bounds.right) {
      row.scrollBy({ left: (link.left + link.right - bounds.left - bounds.right) / 2, behavior: 'instant' })
    }
  }, [active, visible])

  function navigate(event, anchor) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    const target = document.getElementById(anchor)
    if (!target) return
    event.preventDefault()
    const header = document.getElementById('site-nav')
    const top = target.getBoundingClientRect().top + window.scrollY
    const heading = target.querySelector('h2')
    heading?.focus({ preventScroll: true })
    const offset = (top < window.scrollY ? header?.offsetHeight ?? 0 : 0) + navigation.current.offsetHeight + 24
    if (window.location.hash !== `#${anchor}`) history.pushState(null, '', `#${anchor}`)
    const destination = Math.max(0, top - offset)
    const animate = smooth && 'onscrollend' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches
      && Math.abs(window.scrollY - destination) > 1
    scrollTarget.current = animate ? anchor : null
    window.scrollTo({ top: destination, behavior: animate ? 'smooth' : 'instant' })
    setActive(anchor)
  }

  return (
    <div className="editorial-with-contents" ref={narrative} data-scroll-triggered={scrollTriggered ? '' : undefined}>
      <nav className="editorial-contents editorial-divider" aria-label="Case study contents" ref={navigation} inert={!visible} data-visible={visible ? '' : undefined}>
        <ul className="editorial-contents-links type-caption" ref={links}>
          {items.map(([label, anchor]) => (
            <li key={anchor}>
              <a className="site-nav-action" href={`#${anchor}`} aria-current={anchor === active ? 'location' : undefined} onClick={(event) => navigate(event, anchor)}>
                <span className="site-nav-label">{label}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
      {children}
    </div>
  )
}
