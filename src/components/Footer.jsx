import React from 'react'
import { Link } from 'react-router-dom'
import { AGENCY_INFO } from '../data/agencyData'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link to="/" className="logo">
              <img src="/assets/logo-placeholder.svg" alt="SoftAppix logo" className="logo-icon" loading="lazy" />
              <span>SoftAppix</span>
            </Link>
            <p style={{ fontSize: '0.875rem', maxWidth: '30ch', marginTop: '8px' }}>
              Websites, custom software, mobile apps, logos, and workflow automations built for local businesses, B2B brands, and enterprises.
            </p>
          </div>

          <div className="footer-col">
            <h4>Navigation</h4>
            <ul className="footer-list">
              <li><Link to="/work">Work</Link></li>
              <li><Link to="/#services">Services</Link></li>
              <li><Link to="/case-studies">Case Studies</Link></li>
              <li><Link to="/why-us">Why Us</Link></li>
              <li><Link to="/about">About</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Direct Contact</h4>
            <ul className="footer-list">
              <li><a href={`mailto:${AGENCY_INFO.email}`}>{AGENCY_INFO.email}</a></li>
              <li><a href={AGENCY_INFO.whatsappUrl} target="_blank" rel="noopener noreferrer">WhatsApp: {AGENCY_INFO.phone}</a></li>
              <li>{AGENCY_INFO.city}</li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Socials</h4>
            <ul className="footer-list">
              {AGENCY_INFO.socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} SoftAppix. All rights reserved.</p>
          <p>Engineered in Indore, India</p>
        </div>
      </div>
    </footer>
  )
}
