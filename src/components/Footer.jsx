import { useEffect, useRef, useState } from 'react'
import { EMAIL, LINKEDIN } from '../data/contact'
import { pickInteractionColor } from '../data/interactionPalette'
import './SiteActionUnderline.css'
import './Footer.css'

const footerHeadline = 'Your move.'
const mobileScrollQuery = '(width < 768px) and (hover: none)'
let colorIndex = 0
const headlineCharacters = Array.from(footerHeadline, (character) => {
  if (/\s/.test(character)) return { character }

  const index = colorIndex++
  return { character, delay: index * 35 }
})

const socialLinks = [
  { label: 'GitHub', href: 'https://github.com/gonengen' },
  { label: 'ADPList', href: 'https://adplist.org/mentors/gonen-maatuk-clUB' },
  { label: 'Medium', href: 'https://medium.com/@darealgoni' },
  { label: 'Dribbble', href: 'https://dribbble.com/gonen-maatuk' },
]

function applyHeadlineColors(headline, previousFirstColor) {
  let previous = previousFirstColor
  let firstColor
  headline.querySelectorAll('.footer-headline-letter').forEach((letter, index) => {
    const color = pickInteractionColor(previous)
    if (index === 0) firstColor = color
    letter.style.setProperty('--letter-color', `var(--palette-${color})`)
    previous = color
  })
  return firstColor
}

export default function Footer() {
  const [copied, setCopied] = useState(false)
  const resetCopy = useRef(null)
  const headingRef = useRef(null)
  const headlineRef = useRef(null)
  const previousFirstColor = useRef(null)

  function colorHeadline(event) {
    if (event.pointerType === 'touch') return

    const headline = event.currentTarget
    previousFirstColor.current = applyHeadlineColors(headline, previousFirstColor.current)
    headline.setAttribute('data-color-hover', '')
  }

  useEffect(() => {
    const heading = headingRef.current
    const headline = headlineRef.current
    const mobile = window.matchMedia(mobileScrollQuery)
    const observer = new IntersectionObserver(([entry]) => {
      if (!mobile.matches) return
      if (entry.intersectionRatio === 1 && !headline.hasAttribute('data-color-scroll')) {
        previousFirstColor.current = applyHeadlineColors(headline, previousFirstColor.current)
        headline.setAttribute('data-color-scroll', '')
      } else if (entry.intersectionRatio === 0) {
        headline.removeAttribute('data-color-scroll')
      }
    }, { threshold: [0, 1] })

    function updateObservation() {
      observer.disconnect()
      if (mobile.matches) observer.observe(heading)
      else headline.removeAttribute('data-color-scroll')
    }

    updateObservation()
    mobile.addEventListener('change', updateObservation)
    return () => {
      mobile.removeEventListener('change', updateObservation)
      observer.disconnect()
    }
  }, [])

  useEffect(() => () => window.clearTimeout(resetCopy.current), [])

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      window.clearTimeout(resetCopy.current)
      resetCopy.current = window.setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${EMAIL}`
    }
  }

  return (
    <footer id="footer" className="flex flex-col gap-[var(--spacing-element-x)] py-[var(--spacing-stack)]">
      <div className="flex flex-col items-start justify-between gap-[var(--spacing-element-y)] lg:flex-row">
        <p ref={headingRef} className="type-display">
          <span className="sr-only">{footerHeadline}</span>
          <span
            ref={headlineRef}
            className="footer-headline"
            aria-hidden="true"
            onPointerEnter={colorHeadline}
            onPointerLeave={(event) => event.currentTarget.removeAttribute('data-color-hover')}
            onPointerCancel={(event) => event.currentTarget.removeAttribute('data-color-hover')}
          >
            {headlineCharacters.map(({ character, delay }, index) => (
              delay !== undefined ? (
                <span
                  className="footer-headline-letter"
                  key={index}
                  style={{ '--letter-delay': `${delay}ms` }}
                >
                  {character}
                </span>
              ) : character
            ))}
          </span>
        </p>
        <div className="type-caption flex flex-wrap items-center gap-x-3 gap-y-3">
          <button type="button" className="inline-flex cursor-pointer items-center gap-[var(--spacing-inner)] text-left site-nav-action" onClick={handleCopyEmail} aria-live="polite">
            <svg aria-hidden="true" className="size-[1em] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M12 2.5v19M3.77 7.25l16.46 9.5m0-9.5-16.46 9.5" />
            </svg>
            <span className="site-nav-label">{copied ? 'Copied!' : 'Copy email'}</span>
          </button>
          <span className="footer-contact-divider" aria-hidden="true" />
          <a className="site-nav-action" href={LINKEDIN}><span className="site-nav-label">LinkedIn ↗</span></a>
        </div>
      </div>
      <nav className="type-caption editorial-divider flex flex-wrap gap-x-6 gap-y-3 pt-[var(--spacing-element-y)]" aria-label="Social links">
        {socialLinks.map(({ label, href }) => (
          <a key={label} className="site-nav-action" href={href}><span className="site-nav-label">{label} ↗</span></a>
        ))}
      </nav>
    </footer>
  )
}
