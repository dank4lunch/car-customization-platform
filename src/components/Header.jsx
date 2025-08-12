import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import './Header.css'

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const location = useLocation()

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  const closeMenu = () => {
    setIsMenuOpen(false)
  }

  const isActive = (path) => {
    return location.pathname === path ? 'nav-link active' : 'nav-link'
  }

  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <Link to="/" className="logo" onClick={closeMenu}>
            <span className="logo-text">ZA Etc</span>
            <span className="logo-subtitle">South African Artisan Jewelry</span>
          </Link>

          <button 
            className={`menu-toggle ${isMenuOpen ? 'active' : ''}`}
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>

          <nav className={`nav ${isMenuOpen ? 'nav-open' : ''}`}>
            <Link to="/" className={isActive('/')} onClick={closeMenu}>
              Home
            </Link>
            <Link to="/shop" className={isActive('/shop')} onClick={closeMenu}>
              Shop
            </Link>
            <Link to="/about" className={isActive('/about')} onClick={closeMenu}>
              About
            </Link>
            <Link to="/designers" className={isActive('/designers')} onClick={closeMenu}>
              Designers
            </Link>
            <Link to="/stores" className={isActive('/stores')} onClick={closeMenu}>
              Stores
            </Link>
            <Link to="/events" className={isActive('/events')} onClick={closeMenu}>
              Events
            </Link>
            <Link to="/contact" className={isActive('/contact')} onClick={closeMenu}>
              Contact
            </Link>
          </nav>
        </div>
      </div>
    </header>
  )
}

export default Header
