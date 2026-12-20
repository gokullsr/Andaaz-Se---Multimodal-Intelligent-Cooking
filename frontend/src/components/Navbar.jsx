import { ArrowUpRight, Menu, X } from 'lucide-react'
import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import Brand from './Brand'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="site-header">
      <div className="header-inner">
        <Brand />
        <nav aria-label="Main navigation" className={`main-nav${menuOpen ? ' is-open' : ''}`}>
          <NavLink end onClick={() => setMenuOpen(false)} to="/">Home</NavLink>
          <Link onClick={() => setMenuOpen(false)} to="/#how-it-works">How it works</Link>
          <NavLink onClick={() => setMenuOpen(false)} to="/history">My recipes</NavLink>
        </nav>
        <Link className="button button-small header-cta" onClick={() => setMenuOpen(false)} to="/upload">
          <span>Try it free</span>
          <ArrowUpRight aria-hidden="true" size={16} />
        </Link>
        <button
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="mobile-menu"
          onClick={() => setMenuOpen((open) => !open)}
          type="button"
        >
          {menuOpen ? <X aria-hidden="true" size={21} /> : <Menu aria-hidden="true" size={22} />}
        </button>
      </div>
    </header>
  )
}

export default Navbar
