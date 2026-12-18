import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { usePageMeta } from '../utils/usePageMeta'
import TiltCard from '../components/TiltCard'
import { WHY_US_TIPS } from '../data/agencyData'

export default function WhyUs() {
  usePageMeta({
    title: 'Why SoftAppix | 3 Practical Lessons From Real Client Builds',
    description: 'Three practical engineering and conversion lessons SoftAppix applies to every website, app, and automation we ship.',
    path: '/why-us'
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
            <span>Why Us</span>
          </div>
          <span className="section-eyebrow">Field Notes</span>
          <h1 className="section-title" style={{ fontSize: 'var(--text-4xl)' }}>
            3 Practical Things We Learned <span className="highlight">Shipping 20+ Projects.</span>
          </h1>
          <p className="section-subtitle" style={{ maxWidth: '60ch' }}>
            Instead of generic agency promises, here are three real-world lessons from building for local businesses and B2B exporters — and how we apply them to your build.
          </p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container">
          <div className="tips-grid">
            {WHY_US_TIPS.map((tip) => (
              <TiltCard key={tip.number} maxTilt={5}>
                <article className="tip-card">
                  <span className="service-code">[{tip.number}]</span>
                  <h2 style={{ fontSize: '1.25rem' }}>{tip.title}</h2>
                  <p style={{ fontSize: '0.9375rem', color: 'var(--color-ink-muted)' }}>{tip.lesson}</p>
                  <div style={{ marginTop: 'auto', paddingTop: '14px', borderTop: '1px solid var(--color-border)', fontSize: '0.875rem' }}>
                    <strong style={{ color: 'var(--color-primary)' }}>How we build it: </strong>
                    {tip.practical}
                  </div>
                </article>
              </TiltCard>
            ))}
          </div>

          <div style={{ marginTop: '48px', display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <Link to="/" state={{ scrollToContact: true }} className="btn btn-primary">
              Start a Project
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
            <Link to="/case-studies" className="btn btn-secondary">
              Read Case Studies
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
