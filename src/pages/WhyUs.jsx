import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Check, X, Calendar } from 'lucide-react'
import { usePageMeta } from '../utils/usePageMeta'
import TiltCard from '../components/TiltCard'
import { WHY_US_TIPS, AGENCY_INFO } from '../data/agencyData'

const TYPICAL_AGENCY_ISSUES = [
  'Weeks of back-and-forth through account managers',
  'Heavy drag-and-drop templates that stall on 4G',
  '10-field contact forms that leak mobile leads',
  'Disappearing after launch with zero support'
]

const SOFTAPPIX_ADVANTAGES = [
  'Talk directly to the engineers and designers building your product',
  'Lean, sub-second React & semantic builds tested at 360px+',
  '2-tap WhatsApp capture + automated lead routing from day one',
  'Full code ownership, < 24h replies, and ongoing launch care'
]

export default function WhyUs() {
  usePageMeta({
    title: 'Why SoftAppix | 3 Practical Lessons From Real Client Builds',
    description: 'Three practical engineering and conversion lessons SoftAppix applies to every website, app, and automation we ship, plus how we compare.',
    path: '/why-us'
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
            <span>Why Us</span>
          </div>
          <h1>
            3 Practical Things We Learned{' '}
            <span className="highlight">Shipping 20+ Projects.</span>
          </h1>
          <p>
            Real-world lessons from building for local businesses and B2B exporters — and how we apply them to your build.
          </p>
        </div>
      </header>

      {/* 3 Practical Lessons */}
      <section className="section-pad" style={{ paddingTop: '36px' }}>
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">From Real Builds</span>
            <h2 className="section-title">What actually moves the needle after launch.</h2>
          </div>

          <div className="tips-grid">
            {WHY_US_TIPS.map((tip, idx) => (
              <TiltCard key={tip.number} maxTilt={4}>
                <article className={`tip-card ${idx === 0 ? 'tip-card-peach' : ''}`}>
                  <span className="review-tag">{tip.number}</span>
                  <h3 style={{ fontSize: '1.25rem' }}>{tip.title}</h3>
                  <p style={{ fontSize: '0.9375rem', color: idx === 0 ? 'var(--color-ink-strong)' : 'var(--color-ink-muted)' }}>{tip.lesson}</p>
                  <div style={{ marginTop: 'auto', paddingTop: '14px', borderTop: `1px solid ${idx === 0 ? 'rgba(28, 25, 23, 0.16)' : 'var(--color-border)'}`, fontSize: '0.875rem' }}>
                    <strong style={{ color: idx === 0 ? 'var(--color-ink-strong)' : 'var(--color-primary)' }}>How we build it: </strong>
                    {tip.practical}
                  </div>
                </article>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison */}
      <section className="section-pad" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">The Difference</span>
            <h2 className="section-title">SoftAppix vs. typical agencies.</h2>
          </div>

          <div className="work-grid">
            <TiltCard maxTilt={3}>
              <article className="work-card">
                <span className="problem-code">TYPICAL AGENCY</span>
                <h3 style={{ fontSize: '1.25rem' }}>Slow handoffs &amp; bloated templates</h3>
                <ul className="bento-bullets">
                  {TYPICAL_AGENCY_ISSUES.map((item) => (
                    <li key={item}>
                      <X size={15} style={{ color: 'var(--color-ink-muted)', flexShrink: 0, marginTop: '2px' }} aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </TiltCard>

            <TiltCard maxTilt={3}>
              <article className="work-card tip-card-peach">
                <span className="review-tag">SOFTAPPIX LAB</span>
                <h3 style={{ fontSize: '1.25rem' }}>Direct builders &amp; conversion focus</h3>
                <ul className="bento-bullets">
                  {SOFTAPPIX_ADVANTAGES.map((item) => (
                    <li key={item}>
                      <Check size={15} className="bullet-check" style={{ color: 'var(--color-ink-strong)', marginTop: '2px' }} aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </TiltCard>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="final-cta-dark">
        <div className="container">
          <span className="hero-eyebrow" style={{ marginBottom: '16px' }}>
            <span className="live-dot" aria-hidden="true"></span>
            Reply within 24 hours
          </span>
          <h2>
            Want a build that actually <span style={{ color: 'var(--color-peach)' }}>wins customers?</span>
          </h2>
          <p>
            Message us your goal on WhatsApp or email — we’ll map out a clear plan, timeline, and quote within 24 hours.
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
