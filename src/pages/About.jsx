import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Calendar } from 'lucide-react'
import { usePageMeta } from '../utils/usePageMeta'
import TiltCard from '../components/TiltCard'
import { TEAM_MEMBERS, AGENCY_INFO } from '../data/agencyData'

const STORY_FACTS = [
  { value: '2025', label: 'Year Founded' },
  { value: 'Indore', label: 'HQ & Remote-First' },
  { value: '4G-Ready', label: 'Mobile-First Standard' },
  { value: 'Direct', label: 'Zero Middlemen' }
]

const CORE_PRINCIPLES = [
  {
    code: '01',
    title: 'Speed & Clarity First',
    description: 'Every website and app is engineered mobile-first from 360px up with clean semantic code and zero layout shift.'
  },
  {
    code: '02',
    title: 'Conversion Over Fluff',
    description: 'We pair sharp copy with 2-tap WhatsApp capture and automated lead routing so your traffic turns into real enquiries.'
  },
  {
    code: '03',
    title: 'Long-Term Partnership',
    description: 'You own your code and assets outright, backed by < 24h communication and hands-on post-launch support.'
  }
]

export default function About() {
  usePageMeta({
    title: 'About SoftAppix | Software Agency in Indore',
    description: 'Learn how SoftAppix started in Indore, our engineering principles, and the team building fast websites, apps, logos, and automations.',
    path: '/about'
  })

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <>
      <header className="page-intro">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <span>About</span>
          </div>
          <h1>
            Local Roots.{' '}
            <span className="highlight">Global Engineering Standards.</span>
          </h1>
          <p>
            Based in {AGENCY_INFO.city}, SoftAppix helps local businesses, B2B exporters, and growing enterprises ship reliable digital products without agency overhead.
          </p>
        </div>
      </header>

      {/* Our Story */}
      <section className="section-pad" style={{ paddingTop: '36px' }}>
        <div className="container">
          <div className="bento-wide-inner" style={{ gap: '40px' }}>
            <div>
              <span className="section-eyebrow">Our Story</span>
              <p className="tagline-poppins" style={{ fontWeight: 600, color: 'var(--color-primary)', marginBottom: '6px' }}>
                {AGENCY_INFO.taglineHindi} — {AGENCY_INFO.taglineEnglish}
              </p>
              <h2 className="section-title">Why we started SoftAppix.</h2>
              <p style={{ fontSize: '0.95rem', color: 'var(--color-ink-body)', marginBottom: '16px' }}>
                SoftAppix began with a clear observation: great local businesses and B2B manufacturers were losing customers online simply because enquiries went unanswered on calls, WhatsApp, or slow mobile sites.
              </p>
              <p style={{ fontSize: '0.95rem', color: 'var(--color-ink-body)', marginBottom: '20px' }}>
                We bridge that gap by combining custom AI &amp; lead automations, clean web/mobile engineering, and brand systems — every build scoped 1-on-1 in a 15-minute meet.
              </p>
              <div className="bento-media-frame" style={{ marginTop: 0 }}>
                <img
                  src="/assets/automation-sandbox.jpg"
                  alt="SoftAppix AI and WhatsApp lead capture engineering flow"
                  className="bento-media-img"
                  loading="lazy"
                />
              </div>
            </div>

            <div className="work-grid" style={{ gap: '16px' }}>
              {STORY_FACTS.map((fact) => (
                <TiltCard key={fact.label} maxTilt={4}>
                  <div className="process-card">
                    <span className="stat-strip-val" style={{ color: 'var(--color-primary)', fontSize: '1.65rem' }}>
                      {fact.value}
                    </span>
                    <span style={{ fontSize: '0.85rem', color: 'var(--color-ink-muted)', fontWeight: 500 }}>
                      {fact.label}
                    </span>
                  </div>
                </TiltCard>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Core Principles */}
      <section className="section-pad" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Our Principles</span>
            <h2 className="section-title">How we approach every build.</h2>
          </div>

          <div className="tips-grid">
            {CORE_PRINCIPLES.map((item, idx) => (
              <TiltCard key={item.code} maxTilt={4}>
                <article className={`tip-card ${idx === 0 ? 'tip-card-peach' : ''}`}>
                  <span className="process-step-num" style={idx === 0 ? { color: 'var(--color-ink-strong)' } : undefined}>[{item.code}]</span>
                  <h3 style={{ fontSize: '1.2rem' }}>{item.title}</h3>
                  <p style={{ fontSize: '0.9rem', color: idx === 0 ? 'var(--color-ink-strong)' : 'var(--color-ink-muted)' }}>{item.description}</p>
                </article>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section-pad" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">The Team</span>
            <h2 className="section-title">Who builds your product.</h2>
          </div>

          <div className="team-grid">
            {TEAM_MEMBERS.map((member) => (
              <TiltCard key={member.name} maxTilt={4}>
                <article className="team-card" style={{ height: '100%' }}>
                  {member.photo && (
                    <img
                      src={member.photo}
                      alt={`${member.name} portrait`}
                      className="team-photo"
                      loading="lazy"
                    />
                  )}
                  <div style={{ minWidth: 0, width: '100%' }}>
                    <h3>{member.name}</h3>
                    <div className="team-role">{member.role}</div>
                    <p className="team-bio">{member.bio}</p>
                    <div className="team-meta-grid">
                      <div className="team-meta-row">
                        <strong>Location: </strong>
                        <span>{member.location}</span>
                      </div>
                      <div className="team-meta-row">
                        <strong>Primary Focus: </strong>
                        <span>{member.focus}</span>
                      </div>
                      <div className="team-meta-row">
                        <strong>Core Stack: </strong>
                        <span>{member.coreStack}</span>
                      </div>
                      <div className="team-meta-row">
                        <strong>Highlights Slot: </strong>
                        <span>{member.experienceSlot}</span>
                      </div>
                    </div>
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
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="final-cta-dark">
        <div className="container">
          <span className="hero-eyebrow" style={{ marginBottom: '16px' }}>
            <span className="live-dot" aria-hidden="true"></span>
            Work With Us
          </span>
          <h2>
            Ready to upgrade your <span style={{ color: 'var(--color-peach)' }}>digital presence?</span>
          </h2>
          <p>
            Tell us what you’re building — we’ll reply within 24 hours with a clear plan and timeline.
          </p>
          <div className="final-cta-actions">
            <a
              href={AGENCY_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              Chat on WhatsApp Now
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <a
              href={AGENCY_INFO.calUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-dark-outline"
            >
              <Calendar size={16} aria-hidden="true" />
              Book a 15-minute call
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
