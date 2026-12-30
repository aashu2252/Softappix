import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { usePageMeta } from '../utils/usePageMeta'
import TiltCard from '../components/TiltCard'
import { LIVE_PROJECTS, STATS_STRIP } from '../data/agencyData'

const CATEGORIES = ['All', 'Web', 'Software', 'Automation']

export default function Work() {
  usePageMeta({
    title: 'Our Work | SoftAppix Live Websites, Software & Automations',
    description: 'Browse live websites, B2B portals, custom software, and automation workflows shipped by SoftAppix.',
    path: '/work'
  })

  const [filter, setFilter] = useState('All')

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const visibleProjects = LIVE_PROJECTS.filter((p) =>
    filter === 'All' ? true : p.category === filter
  )

  return (
    <>
      <header className="page-intro">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <span>Work</span>
          </div>
          <h1>
            Shipped Systems <span className="highlight">Running Live.</span>
          </h1>
          <p>
            Every project below is built for speed, clarity, and measurable customer enquiries. Filter by discipline to inspect our work.
          </p>
        </div>
      </header>

      <section className="section-pad" style={{ paddingTop: '32px' }}>
        <div className="container">
          <div className="filter-chips" role="group" aria-label="Filter projects by category">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`filter-chip ${filter === cat ? 'active' : ''}`}
                onClick={() => setFilter(cat)}
                aria-pressed={filter === cat}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="work-grid">
            {visibleProjects.map((project) => (
              <TiltCard key={project.id} maxTilt={4}>
                <article className="work-card">
                  {project.previewImage && (
                    <div className="work-preview-frame">
                      <div className="work-preview-bar">
                        <div className="mac-dots" aria-hidden="true">
                          <span></span>
                          <span></span>
                          <span></span>
                        </div>
                      </div>
                      <img
                        src={project.previewImage}
                        alt={`${project.name} website preview`}
                        className="work-preview-img"
                        loading="lazy"
                      />
                    </div>
                  )}

                  <div className="work-title-row">
                    <div className="work-brand-head">
                      <img
                        src={project.logo}
                        alt={`${project.name} logo`}
                        className="work-client-logo"
                        loading="lazy"
                      />
                      <h2>{project.name}</h2>
                    </div>
                    <span className="work-metric">{project.metric}</span>
                  </div>

                  <p style={{ fontSize: '0.875rem', color: 'var(--color-ink-muted)' }}>{project.summary}</p>

                  <div className="work-card-footer">
                    <div className="stack-pills">
                      {project.stack.map((tech) => (
                        <span key={tech} className="stack-pill">{tech}</span>
                      ))}
                    </div>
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
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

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
    </>
  )
}
