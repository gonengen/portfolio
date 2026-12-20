import { useEffect, useRef, useState } from 'react'
import { useTheme } from '../context/ThemeContext'

const BRIGHT_INVITE_HEX = '000000'
const DARK_INVITE_HEX = 'FFFFFF'
const DELETE_STEP_MS = 35
const TYPE_STEP_MS = 45

function inviteHexForTheme(isDark) {
  return isDark ? DARK_INVITE_HEX : BRIGHT_INVITE_HEX
}

function delay(ms) {
  return new Promise((resolve) => {
    window.setTimeout(resolve, ms)
  })
}

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export default function HexThemeToggle() {
  const { isDark, toggleTheme } = useTheme()
  const inviteHex = inviteHexForTheme(isDark)
  const [displayText, setDisplayText] = useState(inviteHex)
  const [showCursor, setShowCursor] = useState(false)
  const isAnimatingRef = useRef(false)
  const runIdRef = useRef(0)

  useEffect(() => {
    if (isAnimatingRef.current) return
    setDisplayText(inviteHex)
  }, [inviteHex])

  useEffect(
    () => () => {
      runIdRef.current += 1
    },
    [],
  )

  const handleClick = async () => {
    if (isAnimatingRef.current) return

    if (prefersReducedMotion()) {
      toggleTheme()
      return
    }

    isAnimatingRef.current = true
    const runId = ++runIdRef.current
    const fromHex = displayText
    const nextHex = inviteHexForTheme(!isDark)

    setShowCursor(true)

    for (let index = fromHex.length; index >= 0; index -= 1) {
      if (runId !== runIdRef.current) {
        isAnimatingRef.current = false
        setShowCursor(false)
        return
      }
      setDisplayText(fromHex.slice(0, index))
      await delay(DELETE_STEP_MS)
    }

    toggleTheme()

    for (let index = 1; index <= nextHex.length; index += 1) {
      if (runId !== runIdRef.current) {
        isAnimatingRef.current = false
        setShowCursor(false)
        return
      }
      setDisplayText(nextHex.slice(0, index))
      await delay(TYPE_STEP_MS)
    }

    if (runId !== runIdRef.current) {
      isAnimatingRef.current = false
      setShowCursor(false)
      return
    }

    setShowCursor(false)
    isAnimatingRef.current = false
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={isDark ? 'Switch to bright mode' : 'Switch to dark mode'}
      className="site-nav-action hex-theme-toggle inline-flex min-w-[7ch] cursor-pointer items-center justify-center px-4 py-3 type-caption font-mono text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
    >
      <span aria-hidden="true" className="site-nav-label tabular-nums">
        {displayText}
        {showCursor ? '|' : ''}
      </span>
    </button>
  )
}
