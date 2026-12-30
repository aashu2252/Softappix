import React from 'react'
import { Link } from 'react-router-dom'
import { AGENCY_INFO } from '../data/agencyData'
import BrandLogo from './BrandLogo'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link to="/" className="logo" aria-label="SoftAppix Home">
              <BrandLogo variant="light" size={30} />
            </Link>
            <p className="tagline-poppins" style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--color-peach)', marginTop: '14px', marginBottom: '4px' }}>
              {AGENCY_INFO.taglineHindi}
            </p>
            <p style={{ fontSize: '0.875rem', maxWidth: '32ch', color: '#d6d3d1' }}>
              {AGENCY_INFO.taglineEnglish} Custom AI automations, websites &amp; software scoped 1-on-1.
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
              <li><a href={AGENCY_INFO.website}>{AGENCY_INFO.domain}</a></li>
              <li><a href={`mailto:${AGENCY_INFO.email}`}>{AGENCY_INFO.email}</a></li>
              <li><a href={AGENCY_INFO.whatsappUrl} target="_blank" rel="noopener noreferrer">WhatsApp: {AGENCY_INFO.phone}</a></li>
              <li><a href={AGENCY_INFO.calUrl} target="_blank" rel="noopener noreferrer">Book a 15-min Call</a></li>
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
          <p>Indore, Madhya Pradesh, India</p>
        </div>
      </div>
    </footer>
  )
}
