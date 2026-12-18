import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { usePageMeta } from '../utils/usePageMeta'
import TiltCard from '../components/TiltCard'
import { LIVE_PROJECTS } from '../data/agencyData'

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
      <section className="page-hero-sub blueprint-grid-bg">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <span>Work</span>
          </div>
          <span className="section-eyebrow">Live Work</span>
          <h1 className="section-title" style={{ fontSize: 'var(--text-4xl)' }}>
            Real Systems <span className="highlight">Running Live.</span>
          </h1>
          <p className="section-subtitle" style={{ maxWidth: '60ch' }}>
            Every project below is built for speed, clarity, and measurable customer enquiries. Filter by discipline to inspect our work.
          </p>
        </div>
      </section>

      <section className="section-pad">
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
                    <h2>{project.name}</h2>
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
    </>
  )
}
