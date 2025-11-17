import React, { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import Button from '../common/Button/Button'
import './Header.css'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setIsMenuOpen(false)
  }, [location])

  const navItems = [
    { path: '/', label: 'Home' },
    { path: '/about', label: 'About' },
    { path: '/ventures', label: 'Ventures' },
    { path: '/gallery', label: 'Gallery' },
    { path: '/contact', label: 'Contact' }
  ]

  return (
    <header className={`header ${isScrolled ? 'header-scrolled' : ''}`}>
      <div className="container">
        <div className="header-content">
          <Link to="/" className="logo">
            {/* ✔ FIXED IMAGE PATH */}
            <img src="/images/multi.jpeg" alt="Universal MultiTrading Inc" />

            <div className="logo-text">
              <span className="logo-main">Universal MultiTrading</span>
              <span className="logo-sub">Fenix Group</span>
            </div>
          </Link>

          <nav className={`nav ${isMenuOpen ? 'nav-open' : ''}`}>
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`nav-link ${
                  location.pathname === item.path ? 'nav-link-active' : ''
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="header-actions">
            <Button 
              variant="primary" 
              size="small" 
              as={Link} 
              to="/contact"
              className="cta-button"
            >
              Get In Touch
            </Button>
            
            <button 
              className={`menu-toggle ${isMenuOpen ? 'menu-toggle-open' : ''}`}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header
