import React, { useState, useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Check,
  Calendar
} from 'lucide-react'
import { usePageMeta } from '../utils/usePageMeta'
import { BrandSymbol } from '../components/BrandLogo'
import {
  HeroChatShowcase,
  DiagnosticWorkbench,
  ServicesEditorialShowcase,
  IndustryBlueprintSwitcher,
  InteractiveTimeline
} from '../components/InteractiveSections'
import {
  AGENCY_INFO,
  MARQUEE_KEYWORDS,
  WHY_SOFTAPPIX_PILLARS,
  LIVE_PROJECTS,
  CLIENT_REVIEWS,
  STATS_STRIP
} from '../data/agencyData'

const WORK_FILTERS = ['All', 'Web', 'Software', 'Automation']

export default function Home() {
  usePageMeta({
    title: 'SoftAppix | Websites, Apps & Automations Built to Win Customers',
    description: 'SoftAppix partners with local businesses, B2B brands, and growing enterprises to ship fast websites, custom software, mobile apps, logos, and workflow automations.',
    path: '/'
  })

  const location = useLocation()
  const contactRef = useRef(null)
  const reviewsTrackRef = useRef(null)

  const [workFilter, setWorkFilter] = useState('All')

  useEffect(() => {
    if (location.state && location.state.scrollToContact && contactRef.current) {
      setTimeout(() => {
        contactRef.current.scrollIntoView({ behavior: 'smooth' })
        window.history.replaceState({}, document.title)
      }, 100)
    } else if (location.hash) {
      const target = document.getElementById(location.hash.replace('#', ''))
      if (target) {
        setTimeout(() => target.scrollIntoView({ behavior: 'smooth' }), 100)
      }
    }
  }, [location])

  const filteredProjects = LIVE_PROJECTS.filter((project) =>
    workFilter === 'All' ? true : project.category === workFilter
  )

  const scrollReviews = (direction) => {
    if (!reviewsTrackRef.current) return
    const width = reviewsTrackRef.current.clientWidth
    reviewsTrackRef.current.scrollBy({
      left: direction === 'next' ? width * 0.75 : -width * 0.75,
      behavior: 'smooth'
    })
  }

  const scrollToContact = (e) => {
    e.preventDefault()
    if (contactRef.current) {
      contactRef.current.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <>
      {/* 1. FULL-SIZED HERO */}
      <section className="hero-full" id="hero">
        <div className="hero-cropped-bubbles" aria-hidden="true">
          <BrandSymbol size={360} variant="dark" />
        </div>
        <div className="container">
          <div className="hero-grid">
            <div>
              <span className="hero-eyebrow">
                <span className="live-dot" aria-hidden="true"></span>
                Software Lab · Indore &amp; Remote
              </span>
              <h1 className="hero-headline">
                Never miss a customer <span className="highlight">again.</span>
              </h1>
              <p className="hero-subline">
                SoftAppix builds fast websites, custom software, mobile apps, logos, and workflow automations for local businesses, B2B brands, and growing enterprises.
              </p>
              <div className="hero-ctas">
                <a href="#contact" onClick={scrollToContact} className="btn btn-primary">
                  Start a project
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
                <Link to="/work" className="btn btn-secondary">
                  See our work
                </Link>
              </div>
              <div className="hero-trust-note">
                <span className="hero-trust-item">
                  <Check size={14} className="bullet-check" aria-hidden="true" />
                  Reply within 24h
                </span>
                <span className="hero-trust-item">
                  <Check size={14} className="bullet-check" aria-hidden="true" />
                  20+ Live Projects
                </span>
                <span className="hero-trust-item">
                  <Check size={14} className="bullet-check" aria-hidden="true" />
                  Mobile-First &amp; SEO Ready
                </span>
              </div>
            </div>

            {/* Interactive Brand Conversation Stage (Page 19 & 28) */}
            <HeroChatShowcase />
          </div>
        </div>
      </section>

      {/* DARK KEYWORD MARQUEE BAR */}
      <div className="marquee-band" aria-label="Capabilities overview">
        <div className="marquee-track">
          {[...MARQUEE_KEYWORDS, ...MARQUEE_KEYWORDS].map((keyword, idx) => (
            <span key={idx} className="marquee-item">
              <span>{keyword}</span>
              <span className="marquee-sep" aria-hidden="true">/</span>
            </span>
          ))}
        </div>
      </div>

      {/* BILINGUAL POPPINS TAGLINE STRIP */}
      <div className="ethos-strip">
        <div className="container ethos-inner">
          <span className="ethos-badge-poppins">{AGENCY_INFO.taglineHindi}</span>
          <span>
            {AGENCY_INFO.taglineEnglish} Custom-scoped &amp; quoted in a 15-min call around your workflow.
          </span>
        </div>
      </div>

      {/* 2. SOUNDS FAMILIAR (Interactive Diagnostic Simulator) */}
      <section className="section-pad" id="sounds-familiar">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Interactive Diagnosis</span>
            <h2 className="section-title">Sounds familiar?</h2>
            <p className="section-subtitle">
              Select a bottleneck on the left and test how a SoftAppix build solves it live.
            </p>
          </div>

          <DiagnosticWorkbench />
        </div>
      </section>

      {/* 3. WHAT WE BUILD (Editorial Interactive Index — Zero Bento Card Clutter) */}
      <section className="section-pad" id="services" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">What We Build</span>
            <h2 className="section-title">Custom-scoped systems for speed, leads &amp; automation.</h2>
            <p className="section-subtitle">
              Select a capability below to inspect how it works — every build is discussed 1-on-1 and quoted around your exact requirement.
            </p>
          </div>

          <ServicesEditorialShowcase />
        </div>
      </section>

      {/* 4. WHO WE SERVE (Interactive Industry Blueprint Switcher) */}
      <section className="section-pad" id="who-we-serve" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Who We Serve</span>
            <h2 className="section-title">Select your business model to preview your blueprint.</h2>
          </div>

          <IndustryBlueprintSwitcher />
        </div>
      </section>

      {/* 5. WHY SOFTAPPIX (Editorial Ledger — Zero Repetitive Box Grids) */}
      <section className="section-pad" id="why-softappix">
        <div className="container">
          <div className="why-split">
            <div>
              <span className="section-eyebrow">Why SoftAppix</span>
              <h2 className="section-title">Built by engineers, not account managers.</h2>
              <p className="section-subtitle" style={{ marginBottom: '20px' }}>
                Instead of templated decks and slow handoffs, you get clean code, 4G speed, and direct WhatsApp access.
              </p>
              <Link to="/why-us" className="visit-link">
                Read 3 practical lessons from our builds
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            </div>

            <div className="why-ledger">
              {WHY_SOFTAPPIX_PILLARS.map((pillar) => (
                <div key={pillar.code} className="why-ledger-row">
                  <span className="why-ledger-num">[{pillar.code}]</span>
                  <div>
                    <h3 style={{ fontSize: '1.15rem', marginBottom: '4px' }}>{pillar.title}</h3>
                    <p style={{ fontSize: '0.9rem', color: 'var(--color-ink-muted)' }}>{pillar.description}</p>
                  </div>
                  <span className="why-ledger-metric">{pillar.metric}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. PROOF / LIVE WORK */}
      <section className="section-pad" id="work" style={{ paddingTop: '16px' }}>
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Proof &amp; live work</span>
            <h2 className="section-title">Shipped systems running in production.</h2>
          </div>

          <div className="filter-chips" role="group" aria-label="Filter live projects by category">
            {WORK_FILTERS.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`filter-chip ${workFilter === cat ? 'active' : ''}`}
                onClick={() => setWorkFilter(cat)}
                aria-pressed={workFilter === cat}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="editorial-work-grid">
            {filteredProjects.map((project) => (
              <article key={project.id} className="editorial-work-item">
                {project.previewImage && (
                  <div className="editorial-work-thumb">
                    <img
                      src={project.previewImage}
                      alt={`${project.name} website preview`}
                      className="work-preview-img"
                      loading="lazy"
                    />
                  </div>
                )}

                <div className="editorial-work-head">
                  <h3>{project.name}</h3>
                  <span className="work-metric">{project.metric}</span>
                </div>

                <p style={{ fontSize: '0.9rem', color: 'var(--color-ink-body)' }}>{project.summary}</p>

                <div className="editorial-work-meta">
                  <span>{project.stack.join(' · ')}</span>
                  {project.internal ? (
                    <Link to={project.url} className="visit-link">
                      {project.ctaLabel || 'Inspect Project'}
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </Link>
                  ) : (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="visit-link"
                    >
                      {project.ctaLabel || 'Visit Live Site'}
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. HOW WE WORK (Interactive Timeline Rail) */}
      <section className="section-pad" id="process" style={{ paddingTop: '16px' }}>
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">How We Work</span>
            <h2 className="section-title">Click each stage to inspect the 14-day launch path.</h2>
          </div>

          <InteractiveTimeline />
        </div>
      </section>

      {/* DARK STATS STRIP */}
      <section className="stats-strip" aria-label="Agency track record">
        <div className="container">
          <div className="stats-strip-grid">
            {STATS_STRIP.map((stat) => (
              <div key={stat.label}>
                <span className="stat-strip-val">{stat.value}</span>
                <span className="stat-strip-lbl">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CLIENT REVIEWS CAROUSEL */}
      <section className="section-pad" id="reviews">
        <div className="container">
          <div className="reviews-header-row">
            <div>
              <span className="section-eyebrow">Client Reviews</span>
              <h2 className="section-title">Client proof &amp; review slots.</h2>
              <p className="section-subtitle" style={{ marginTop: '6px' }}>
                Structured cards ready for verified client quotes and WhatsApp/Google review screenshots.
              </p>
            </div>
            <div className="carousel-controls">
              <button
                type="button"
                className="carousel-btn"
                onClick={() => scrollReviews('prev')}
                aria-label="Previous review"
              >
                <ChevronLeft size={18} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="carousel-btn"
                onClick={() => scrollReviews('next')}
                aria-label="Next review"
              >
                <ChevronRight size={18} aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="editorial-quotes-track" ref={reviewsTrackRef} tabIndex={0} aria-label="Client testimonials">
            {CLIENT_REVIEWS.map((review) => (
              <article key={review.id} className="editorial-quote-item">
                <div>
                  <span style={{ fontFamily: 'var(--font-display)', fontSize: '12px', fontWeight: 700, color: 'var(--color-primary)', display: 'block', marginBottom: '10px' }}>
                    {review.tag}
                  </span>
                  <p className="editorial-quote-text">“{review.quote}”</p>
                </div>
                <div className="review-author-row">
                  {review.logo ? (
                    <img
                      src={review.logo}
                      alt={`${review.author} company logo`}
                      className="review-avatar"
                      loading="lazy"
                    />
                  ) : (
                    <span className="review-avatar" aria-hidden="true">{review.initials}</span>
                  )}
                  <div>
                    <div className="review-author">{review.author}</div>
                    <div className="review-role">{review.role}</div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA BLOCK */}
      <section className="final-cta-dark" id="contact" ref={contactRef}>
        <div style={{ position: 'absolute', left: '-70px', bottom: '-70px', opacity: 0.14, pointerEvents: 'none' }} aria-hidden="true">
          <BrandSymbol size={280} variant="light" />
        </div>
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <span className="hero-eyebrow" style={{ marginBottom: '16px' }}>
            <span className="live-dot" aria-hidden="true"></span>
            Reply within 24 hours
          </span>
          <h2>
            Have a project in mind?{' '}
            <span style={{ color: 'var(--color-peach)' }}>Let’s map out your build.</span>
          </h2>
          <p>
            Whether you need a fast website for your local business, a custom B2B portal, a mobile app, or workflow automations — message us directly and get a clear scope within 24 hours.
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
