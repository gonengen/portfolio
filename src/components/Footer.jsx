import { useEffect, useRef, useState } from 'react'
import { EMAIL, LINKEDIN } from '../data/contact'
import { pickInteractionColor } from '../data/interactionPalette'
import Icon from './Icon'
import copyIcon from '@assets/Icons/Property 1=content_copy.svg'
import './Footer.css'

const footerHeadline = 'Your move.'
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

export default function Footer() {
  const [copied, setCopied] = useState(false)
  const resetCopy = useRef(null)
  const previousFirstColor = useRef(null)

  function colorHeadline(event) {
    if (event.pointerType === 'touch') return

    const headline = event.currentTarget
    let previous = previousFirstColor.current
    headline.querySelectorAll('.footer-headline-letter').forEach((letter, index) => {
      const color = pickInteractionColor(previous)
      if (index === 0) previousFirstColor.current = color
      letter.style.setProperty('--letter-color', `var(--palette-${color})`)
      previous = color
    })
    headline.setAttribute('data-color-hover', '')
  }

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
        <p className="type-display">
          <span className="sr-only">{footerHeadline}</span>
          <span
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
          <button type="button" className="inline-flex cursor-pointer items-center gap-[var(--spacing-inner)] text-left hover:underline" onClick={handleCopyEmail} aria-live="polite">
            <Icon src={copyIcon} className="size-[1em]" />
            {copied ? 'Copied!' : 'Copy email'}
          </button>
          <span className="footer-contact-divider" aria-hidden="true" />
          <a className="hover:underline" href={LINKEDIN}>LinkedIn ↗</a>
        </div>
      </div>
      <nav className="type-caption editorial-divider flex flex-wrap gap-x-6 gap-y-3 pt-[var(--spacing-element-y)]" aria-label="Social links">
        {socialLinks.map(({ label, href }) => <a key={label} className="hover:underline" href={href}>{label} ↗</a>)}
      </nav>
    </footer>
  )
}
