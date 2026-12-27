import { useLayoutEffect, useRef, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { projects } from '../data/home'
import { pickInteractionColor } from '../data/interactionPalette'
import HexThemeToggle from './HexThemeToggle'
import './SiteActionUnderline.css'
import './Navbar.css'

const hideScrollThreshold = 8

export default function Navbar({ onWorkChange }) {
  const [open, setOpen] = useState(false)
  const headerRef = useRef(null)
  const workRef = useRef(null)
  const menuRef = useRef(null)
  const previousColor = useRef(null)

  function setMenu(next, restoreFocus = false) {
    if (restoreFocus) workRef.current.focus({ preventScroll: true })
    setOpen(next)
    onWorkChange?.(next)
  }

  function colorProject(event) {
    if (event.pointerType === 'touch') return
    const color = pickInteractionColor(previousColor.current)
    previousColor.current = color
    event.currentTarget.style.setProperty('--work-project-color', `var(--palette-${color})`)
  }

  useLayoutEffect(() => {
    const header = headerRef.current
    header.removeAttribute('data-scroll-hidden')
    if (open) return

    let lastScroll = Math.max(0, window.scrollY)
    let downwardStart = lastScroll
    let hidden = false

    function updateHeader() {
      const scroll = Math.max(0, window.scrollY)
      let nextHidden = hidden
      if (scroll <= hideScrollThreshold || scroll < lastScroll) {
        downwardStart = scroll
        nextHidden = false
      } else if (scroll - downwardStart >= hideScrollThreshold) {
        nextHidden = true
      }
      lastScroll = scroll

      if (nextHidden !== hidden) {
        hidden = nextHidden
        header.toggleAttribute('data-scroll-hidden', hidden)
      }
    }

    window.addEventListener('scroll', updateHeader, { passive: true })
    return () => window.removeEventListener('scroll', updateHeader)
  }, [open])

  useLayoutEffect(() => {
    if (!open) return
    const header = headerRef.current
    const menu = menuRef.current
    const scrollRoot = document.documentElement
    const previousOverflow = scrollRoot.style.overflow
    const previousGutter = scrollRoot.style.scrollbarGutter
    const inertElements = []

    for (let node = header; node.parentElement && node !== document.body; node = node.parentElement) {
      for (const sibling of node.parentElement.children) {
        if (sibling === node || sibling.inert || !(sibling instanceof HTMLElement)) continue
        sibling.setAttribute('inert', '')
        inertElements.push(sibling)
      }
    }

    function sizeMenu() {
      menu.style.setProperty('--work-header-height', `${header.offsetHeight}px`)
    }

    if (window.innerWidth > scrollRoot.clientWidth) scrollRoot.style.scrollbarGutter = 'stable'
    scrollRoot.style.overflow = 'hidden'
    const observer = new ResizeObserver(sizeMenu)
    observer.observe(header)
    sizeMenu()
    menu.scrollTop = 0
    menu.querySelector('a').focus({ preventScroll: true })

    return () => {
      observer.disconnect()
      scrollRoot.style.overflow = previousOverflow
      scrollRoot.style.scrollbarGutter = previousGutter
      for (const element of inertElements) element.removeAttribute('inert')
    }
  }, [open])

  function handleKeys(event) {
    if (!open) return
    if (event.key === 'Escape') {
      event.preventDefault()
      setMenu(false, true)
    }
    if (event.key === 'Tab') {
      const links = event.currentTarget.querySelectorAll('a[href], button')
      const first = links[0]
      const last = links[links.length - 1]
      if (event.shiftKey && event.target === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && event.target === last) {
        event.preventDefault()
        first.focus()
      }
    }
  }

  return (
    <header id="site-nav" ref={headerRef} data-work-open={open} onKeyDown={handleKeys}>
      <div className="site-header-inset">
        <div className="grid min-h-[74px] grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-x-6 max-sm:grid-cols-[1fr_auto] max-sm:pt-1.5">
          <Link to="/" onClick={() => setMenu(false, open)} className="site-nav-action type-caption justify-self-start font-bold"><span className="site-nav-label">GONEN MAATUK</span></Link>
          <nav className="type-caption flex gap-x-8 max-sm:order-last max-sm:col-span-2 max-sm:justify-between" aria-label="Main navigation">
            <button type="button" ref={workRef} aria-expanded={open} aria-controls="site-work-menu" onClick={() => setMenu(!open, open)} className="site-nav-action site-work-trigger flex min-h-11 cursor-pointer items-center">
              <span className="site-nav-label">
                Work
                <svg className="max-md:hidden" aria-hidden="true" width="12" height="8" viewBox="0 0 12 8" fill="none" stroke="currentColor">
                  <path d="m1 1.5 5 5 5-5" />
                </svg>
              </span>
            </button>
            <NavLink to="/about" onClick={() => setMenu(false, open)} className="site-nav-action flex min-h-11 items-center"><span className="site-nav-label">About</span></NavLink>
            <a href="#footer" onClick={() => {
              if (!open) return
              setMenu(false)
              requestAnimationFrame(() => document.getElementById('footer')?.scrollIntoView())
            }} className="site-nav-action flex min-h-11 items-center"><span className="site-nav-label">Contact</span></a>
          </nav>
          <div className="justify-self-end">
            <HexThemeToggle />
          </div>
        </div>
        <div className="editorial-divider" />
      </div>
      <nav id="site-work-menu" ref={menuRef} className="site-work-menu site-header-inset" aria-label="Work" inert={!open}>
        <ul className="site-work-list">
          {projects.map((project) => (
            <li key={project.id} className="editorial-divider">
              <Link
                className="site-work-link type-h1"
                to={project.to}
                onClick={() => setMenu(false, open)}
                onPointerEnter={colorProject}
                onFocus={(event) => {
                  if (event.currentTarget.matches(':focus-visible')) colorProject(event)
                }}
              >
                <span>{project.name}</span>
                <span className="site-work-description v4-project-description type-caption">{project.description}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
