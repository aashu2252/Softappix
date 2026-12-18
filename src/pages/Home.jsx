import React, { useState, useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ArrowUpRight, ChevronLeft, ChevronRight, Check } from 'lucide-react'
import { supabase } from '../supabaseClient'
import { usePageMeta } from '../utils/usePageMeta'
import TiltCard from '../components/TiltCard'
import {
  AGENCY_INFO,
  BLUEPRINT_SPECS,
  MARQUEE_KEYWORDS,
  SERVICES_LIST,
  LIVE_PROJECTS,
  CLIENT_REVIEWS,
  STATS_STRIP,
  PROCESS_STEPS,
  TEAM_MEMBERS
} from '../data/agencyData'

const WORK_FILTERS = ['All', 'Web', 'Software', 'Automation']

export default function Home() {
  usePageMeta({
    title: 'SoftAppix | Websites, Software, Mobile Apps & Automations',
    description: 'SoftAppix designs, builds, and automates fast websites, custom software, mobile apps, and logos for local businesses, B2B brands, and enterprises.',
    path: '/'
  })

  const location = useLocation()
  const contactRef = useRef(null)
  const reviewsTrackRef = useRef(null)

  const [activeSpec, setActiveSpec] = useState('web')
  const [workFilter, setWorkFilter] = useState('All')

  // Contact form state (preserved Supabase integration)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState(null)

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

  const spec = BLUEPRINT_SPECS[activeSpec]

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

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleFormSubmit = async (e) => {
    e.preventDefault()
    if (!formData.name.trim() || !formData.email.trim() || !formData.projectType || !formData.message.trim()) {
      alert('Please fill in all fields')
      return
    }

    setIsSubmitting(true)
    setSubmitStatus(null)

    try {
      const { error } = await supabase.from('contact_submissions').insert([
        {
          name: formData.name,
          email: formData.email,
          project_type: formData.projectType,
          message: formData.message
        }
      ])

      if (error) throw error

      setSubmitStatus('success')
      setFormData({ name: '', email: '', projectType: '', message: '' })
      setTimeout(() => setSubmitStatus(null), 7000)
    } catch (err) {
      console.error('Error submitting form to Supabase:', err)
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <>
      {/* 1. HERO */}
      <section className="hero blueprint-grid-bg" id="hero">
        <div className="hero-glow-orb hero-glow-gold" aria-hidden="true"></div>
        <div className="hero-glow-orb hero-glow-violet" aria-hidden="true"></div>
        <div className="container">
          <div className="hero-grid">
            <div>
              <span className="section-eyebrow">
                <span className="live-dot" aria-hidden="true"></span>
                Digital Engineering Lab • Indore & Remote
              </span>
              <h1 className="hero-headline">
                Websites, Apps & Automations <span className="highlight">Built to Win Customers.</span>
              </h1>
              <p className="hero-subline">
                SoftAppix partners with local businesses, B2B brands, and growing enterprises to ship fast websites, custom software, mobile apps, logos, and workflow automations.
              </p>
              <div className="hero-ctas">
                <a href="#contact" onClick={scrollToContact} className="btn btn-primary">
                  Start a Project
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
                <Link to="/work" className="btn btn-secondary">
                  See Our Work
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
                  Mobile-First & SEO Ready
                </span>
              </div>
            </div>

            {/* 3D Interactive Blueprint Spec Switcher */}
            <div className="hero-3d-stage">
              <div className="hero-3d-ring" aria-hidden="true"></div>
              <TiltCard maxTilt={5}>
                <aside className="blueprint-card" aria-label="Interactive build specification preview">
              <div className="blueprint-topbar">
                <div className="blueprint-dots" aria-hidden="true">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
                <span className="blueprint-code">{spec.code} // LIVE SPEC</span>
              </div>

              <div className="blueprint-tabs" role="tablist" aria-label="Choose build type">
                {Object.values(BLUEPRINT_SPECS).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={activeSpec === item.id}
                    className={`blueprint-tab ${activeSpec === item.id ? 'active' : ''}`}
                    onClick={() => setActiveSpec(item.id)}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              <h2 className="blueprint-title">{spec.title}</h2>
              <div className="blueprint-stack">
                {spec.stack.map((tech) => (
                  <span key={tech} className="blueprint-chip">{tech}</span>
                ))}
              </div>

              <div className="blueprint-metrics">
                {spec.metrics.map((m) => (
                  <div key={m.label} className="blueprint-metric">
                    <span className="blueprint-metric-val">{m.value}</span>
                    <span className="blueprint-metric-lbl">{m.label}</span>
                  </div>
                ))}
              </div>

              <p className="blueprint-deliverable">
                <strong style={{ color: 'var(--color-ink-strong)' }}>Deliverable:</strong> {spec.deliverable}
              </p>
            </aside>
              </TiltCard>
            </div>
          </div>
        </div>

        {/* Keyword Marquee */}
        <div className="marquee-wrap" aria-label="Capabilities overview">
          <div className="marquee-track">
            {[...MARQUEE_KEYWORDS, ...MARQUEE_KEYWORDS].map((keyword, idx) => (
              <span key={idx} className="marquee-item">
                <span>{keyword}</span>
                <span className="marquee-sep" aria-hidden="true">/</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 2. SERVICES */}
      <section className="section-pad services-section" id="services">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">What We Build</span>
            <h2 className="section-title">Four ways we help your business grow.</h2>
            <p className="section-subtitle">
              No bloated retainers. Concrete deliverables engineered for speed, clarity, and enquiries.
            </p>
          </div>

          <div className="services-grid-4">
            {SERVICES_LIST.map((service) => (
              <TiltCard key={service.id} maxTilt={6}>
                <article className="service-card-new">
                  <span className="service-code">[{service.code}]</span>
                  <h3>{service.title}</h3>
                  <p className="service-outcome">{service.outcome}</p>
                  <ul className="service-bullets">
                    {service.bullets.map((bullet) => (
                      <li key={bullet}>
                        <span className="bullet-check" aria-hidden="true">✓</span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* 3. PROOF / LIVE WORK */}
      <section className="section-pad work-section" id="work">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Proof & Live Work</span>
            <h2 className="section-title">Shipped systems running in production.</h2>
            <p className="section-subtitle">
              Filter by category to inspect live client websites, custom software, and automations.
            </p>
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

          <div className="work-grid">
            {filteredProjects.map((project) => (
              <TiltCard key={project.id} maxTilt={5}>
                <article className="work-card">
                <div className="work-card-top">
                  <div className="work-brand">
                    <img
                      src={project.logo}
                      alt={`${project.name} logo`}
                      className="work-logo"
                      loading="lazy"
                    />
                    <h3>{project.name}</h3>
                  </div>
                  <span className="live-badge">
                    <span className="live-dot" aria-hidden="true"></span>
                    {project.status}
                  </span>
                </div>

                <div className="work-meta-row">
                  <span className="work-category">{project.category}</span>
                  <span className="work-metric">{project.metric}</span>
                </div>

                <p style={{ fontSize: '0.9375rem' }}>{project.summary}</p>

                <div className="work-card-footer">
                  <div className="stack-pills">
                    {project.stack.map((tech) => (
                      <span key={tech} className="stack-pill">{tech}</span>
                    ))}
                  </div>
                  {project.internal ? (
                    <Link to={project.url} className="visit-link">
                      Inspect Project
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </Link>
                  ) : (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="visit-link"
                    >
                      Visit Live Site
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* 4. CLIENT REVIEWS CAROUSEL */}
      <section className="section-pad" id="reviews">
        <div className="container">
          <div className="reviews-header-row">
            <div>
              <span className="section-eyebrow">Client Reviews</span>
              <h2 className="section-title">What business owners say after launch.</h2>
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

          <div className="reviews-track" ref={reviewsTrackRef} tabIndex={0} aria-label="Client testimonials">
            {CLIENT_REVIEWS.map((review) => (
              <article key={review.id} className="review-card">
                <span className="review-tag">{review.tag}</span>
                <p className="review-quote">“{review.quote}”</p>
                <div>
                  <div className="review-author">{review.author}</div>
                  <div className="review-role">{review.role}</div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. STATS STRIP */}
      <section className="stats-strip" aria-label="Agency track record">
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

      {/* 6. PROCESS */}
      <section className="section-pad" id="process">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">How We Work</span>
            <h2 className="section-title">From brief to live launch without the guesswork.</h2>
          </div>

          <div className="process-grid">
            {PROCESS_STEPS.map((item) => (
              <article key={item.step} className="process-card">
                <span className="process-step-num">STEP {item.step}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. TEAM */}
      <section className="section-pad team-section-home" id="team">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">The Team</span>
            <h2 className="section-title">Built by engineers & designers who ship.</h2>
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
        </div>
      </section>

      {/* 8. FINAL CTA + CONTACT FORM */}
      <section className="section-pad contact-section" id="contact" ref={contactRef}>
        <div className="container">
          <div className="contact-grid">
            <div className="cta-closing-box">
              <span className="section-eyebrow">
                Start Your Build
              </span>
              <h2>Have a project in mind? Let’s map out your build in 24 hours.</h2>
              <p>
                Whether you need a fast website for your local business, a custom B2B portal, a mobile app, or workflow automations — tell us what you want to achieve.
              </p>
              <a
                href={AGENCY_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                Chat on WhatsApp Now
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>

              <div className="contact-meta-list">
                <div><strong>Email:</strong> {AGENCY_INFO.email}</div>
                <div><strong>Phone / WhatsApp:</strong> {AGENCY_INFO.phone}</div>
                <div><strong>Base:</strong> {AGENCY_INFO.city}</div>
              </div>
            </div>

            <div className="contact-form-card">
              <h3 style={{ fontSize: '1.35rem', marginBottom: '6px' }}>Send a Project Brief</h3>
              <p style={{ fontSize: '0.875rem', color: 'var(--color-ink-muted)', marginBottom: '20px' }}>
                We reply to every enquiry within 24 hours.
              </p>

              {submitStatus === 'success' && (
                <div className="form-alert success" role="status">
                  <strong>Message received!</strong> Thank you — we will review your brief and reply within 24 hours.
                </div>
              )}

              {submitStatus === 'error' && (
                <div className="form-alert error" role="alert">
                  <strong>Could not send message.</strong> Please try again or reach us directly on WhatsApp.
                </div>
              )}

              <form onSubmit={handleFormSubmit}>
                <div className="form-group">
                  <label htmlFor="name">Your Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    placeholder="Full Name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="you@company.com"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="projectType">What do you need?</label>
                  <select
                    id="projectType"
                    name="projectType"
                    value={formData.projectType}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="" disabled>Select project type</option>
                    <option value="web-development">Website / Landing Page</option>
                    <option value="software-development">Custom Software / Mobile App</option>
                    <option value="automations">Workflow Automations</option>
                    <option value="logo-design">Logo & Brand Design</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="message">Project Details</label>
                  <textarea
                    id="message"
                    name="message"
                    rows="4"
                    placeholder="Briefly describe your business, goal, and timeline..."
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                  ></textarea>
                </div>
                <button type="submit" className="btn btn-primary btn-full" disabled={isSubmitting}>
                  {isSubmitting ? 'Sending...' : 'Send Project Brief'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
