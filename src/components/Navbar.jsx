import { Link, NavLink } from 'react-router-dom'
import HexThemeToggle from './HexThemeToggle'
import './Navbar.css'

export default function Navbar() {
  return (
    <header id="site-nav" className="w-full px-6 md:px-8 lg:px-[var(--spacing-page-x)]">
      <div className="grid min-h-[74px] grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-x-6 max-sm:grid-cols-[1fr_auto] max-sm:pt-1.5">
        <Link to="/" className="site-nav-action type-caption justify-self-start font-bold"><span className="site-nav-label">GONEN MAATUK</span></Link>
        <nav className="type-caption flex gap-x-8 max-sm:order-last max-sm:col-span-2 max-sm:justify-center" aria-label="Main navigation">
          <NavLink to="/" end className="site-nav-action flex min-h-11 items-center"><span className="site-nav-label">Home</span></NavLink>
          <NavLink to="/about" className="site-nav-action flex min-h-11 items-center"><span className="site-nav-label">About</span></NavLink>
          <a href="#footer" className="site-nav-action flex min-h-11 items-center"><span className="site-nav-label">Contact</span></a>
        </nav>
        <div className="justify-self-end">
          <HexThemeToggle />
        </div>
      </div>
      <div className="editorial-divider" />
    </header>
  )
}
