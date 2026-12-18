import React, { useState, useEffect } from 'react'
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom'
import { Menu, X, ArrowUpRight } from 'lucide-react'

const NAV_LINKS = [
  { to: '/work', label: 'Work' },
  { to: '/case-studies', label: 'Case Studies' },
  { to: '/why-us', label: 'Why Us' },
  { to: '/about', label: 'About' }
]

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 12)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setIsMenuOpen(false)
  }, [location.pathname])

  useEffect(() => {
    if (!isMenuOpen) return
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setIsMenuOpen(false)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isMenuOpen])

  const handleStartProject = (e) => {
    e.preventDefault()
    setIsMenuOpen(false)
    if (location.pathname === '/') {
      const contactSec = document.getElementById('contact')
      if (contactSec) {
        contactSec.scrollIntoView({ behavior: 'smooth' })
      }
    } else {
      navigate('/', { state: { scrollToContact: true } })
    }
  }

  return (
    <header className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <nav className="container nav-inner" aria-label="Primary Navigation">
        <Link to="/" className="logo">
          <img src="/assets/logo-placeholder.svg" alt="SoftAppix logo" className="logo-icon" />
          <span>SoftAppix</span>
        </Link>

        <ul className="nav-center">
          {NAV_LINKS.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="nav-actions">
          <a
            href="/#contact"
            onClick={handleStartProject}
            className="btn btn-primary nav-cta-desktop"
          >
            Start a Project
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>

          <a
            href="/#contact"
            onClick={handleStartProject}
            className="btn btn-primary nav-cta-mobile-inline"
          >
            Start a Project
          </a>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setIsMenuOpen((prev) => !prev)}
          >
            {isMenuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </nav>

      {isMenuOpen && (
        <div
          className="mobile-drawer-backdrop"
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsMenuOpen(false)
          }}
        >
          <div id="mobile-nav-drawer" className="mobile-drawer" role="dialog" aria-label="Mobile menu">
            <ul className="mobile-drawer-links">
              <li>
                <NavLink
                  to="/"
                  end
                  className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                >
                  Home
                </NavLink>
              </li>
              {NAV_LINKS.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>

            <div className="mobile-drawer-footer">
              <a
                href="/#contact"
                onClick={handleStartProject}
                className="btn btn-primary btn-full"
              >
                Start a Project
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
