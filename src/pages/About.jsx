import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { usePageMeta } from '../utils/usePageMeta'
import { STATS_STRIP, TEAM_MEMBERS, AGENCY_INFO } from '../data/agencyData'

export default function About() {
  usePageMeta({
    title: 'About SoftAppix | Software Agency in Indore',
    description: 'Meet the SoftAppix team in Indore building fast websites, custom software, mobile apps, logos, and automations.',
    path: '/about'
  })

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <>
      <section className="page-hero-sub blueprint-grid-bg">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <span>About</span>
          </div>
          <span className="section-eyebrow">About SoftAppix</span>
          <h1 className="section-title" style={{ fontSize: 'var(--text-4xl)' }}>
            Local Roots. <span className="highlight">Global Engineering Standards.</span>
          </h1>
          <p className="section-subtitle" style={{ maxWidth: '62ch' }}>
            Based in {AGENCY_INFO.city}, SoftAppix helps local businesses, B2B exporters, and growing enterprises ship reliable digital products without enterprise agency overhead.
          </p>
        </div>
      </section>

      <section className="stats-strip" aria-label="SoftAppix metrics">
        <div className="container">
          <div className="stats-strip-grid">
            {STATS_STRIP.map((stat) => (
              <div key={stat.label} className="stat-strip-item">
                <span className="stat-strip-val">{stat.value}</span>
                <span className="stat-strip-lbl">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">The Team</span>
            <h2 className="section-title">Who builds your product.</h2>
          </div>

          <div className="team-grid">
            {TEAM_MEMBERS.map((member) => (
              <article key={member.name} className="team-card">
                <img
                  src={member.photo}
                  alt={member.name}
                  className="team-photo"
                  loading="lazy"
                />
                <div>
                  <h3>{member.name}</h3>
                  <div className="team-role">{member.role}</div>
                  <p className="team-bio">{member.bio}</p>
                  <div className="team-socials">
                    {member.socials.map((s) => (
                      <a
                        key={s.label}
                        href={s.href}
                        target={s.href.startsWith('http') ? '_blank' : undefined}
                        rel={s.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                        className="team-social-link"
                      >
                        {s.label}
                      </a>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div style={{ marginTop: '48px', display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <Link to="/" state={{ scrollToContact: true }} className="btn btn-primary">
              Start a Project
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
            <Link to="/work" className="btn btn-secondary">
              See Live Work
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
