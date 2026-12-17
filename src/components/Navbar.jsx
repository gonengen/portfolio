import { Link, NavLink } from 'react-router-dom'
import darkModeIcon from '@assets/Icons/Property 1=partly_cloudy_night.svg'
import brightModeIcon from '@assets/Icons/Property 1=clear_day.svg'
import Icon from './Icon'
import { useTheme } from '../context/ThemeContext'

export default function Navbar() {
  const { isDark, toggleTheme } = useTheme()

  return (
    <header id="site-nav" className="mx-auto w-full max-w-[1440px] px-[var(--spacing-page-x)] max-lg:px-6">
      <div className="grid min-h-[74px] grid-cols-[1fr_auto_1fr] items-center gap-x-6 max-sm:grid-cols-[1fr_auto] max-sm:pt-1.5">
        <Link to="/" className="type-caption justify-self-start font-bold hover:underline">GONEN MAATUK</Link>
        <nav className="type-caption flex gap-x-8 max-sm:order-last max-sm:col-span-2 max-sm:justify-between" aria-label="Main navigation">
          <NavLink to="/" end className="flex min-h-11 items-center hover:underline">Home</NavLink>
          <NavLink to="/about" className="flex min-h-11 items-center hover:underline">About</NavLink>
          <a href="#footer" className="flex min-h-11 items-center hover:underline">Contact</a>
        </nav>
        <button
          type="button"
          className="grid size-11 cursor-pointer place-items-center justify-self-end rounded-full border border-transparent hover:border-current"
          onClick={toggleTheme}
          aria-label={isDark ? 'Switch to bright mode' : 'Switch to dark mode'}
        >
          <Icon src={isDark ? brightModeIcon : darkModeIcon} />
        </button>
      </div>
      <div className="editorial-divider" />
    </header>
  )
}
