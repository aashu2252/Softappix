import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { supabase } from '../supabaseClient'
import { usePageMeta } from '../utils/usePageMeta'
import { FALLBACK_CASE_STUDIES } from '../data/agencyData'

export default function CaseStudies() {
  usePageMeta({
    title: 'Case Studies | SoftAppix Client Outcomes & Metrics',
    description: 'Explore SoftAppix case studies: real problems, engineered solutions, and hard business results.',
    path: '/case-studies'
  })

  const [caseStudies, setCaseStudies] = useState([])
  const [filter, setFilter] = useState('all')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    window.scrollTo(0, 0)
    fetchCaseStudies()
  }, [])

  const fetchCaseStudies = async () => {
    setLoading(true)
    try {
      const { data, error } = await supabase
        .from('case_studies')
        .select('*')
        .order('id', { ascending: true })

      if (error) throw error

      const formatted = (data || []).map((study) => ({
        ...study,
        techUsed: study.tech_used || study.techUsed || [],
        hardMetric:
          study.lead_increase ||
          study.seo_ranking ||
          study.organic_traffic ||
          study.bounce_rate ||
          'Live Production'
      }))

      setCaseStudies(formatted.length > 0 ? formatted : FALLBACK_CASE_STUDIES)
    } catch (err) {
      console.warn('Using fallback case studies:', err.message)
      setCaseStudies(FALLBACK_CASE_STUDIES)
    } finally {
      setLoading(false)
    }
  }

  const filtered = caseStudies.filter((study) => {
    if (filter === 'all') return true
    const tag = (study.tag || '').toLowerCase().replace(/\s+/g, '-')
    if (filter === 'ecommerce') return tag === 'e-commerce' || tag === 'ecommerce'
    return tag === filter
  })

  return (
    <>
      <section className="page-hero-sub blueprint-grid-bg">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <span>Case Studies</span>
          </div>
          <span className="section-eyebrow">Proven Outcomes</span>
          <h1 className="section-title" style={{ fontSize: 'var(--text-4xl)' }}>
            Problem. Solution. <span className="highlight">Measurable Result.</span>
          </h1>
          <p className="section-subtitle" style={{ maxWidth: '60ch' }}>
            How we help local businesses and B2B brands turn slow or outdated digital presence into qualified enquiries.
          </p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container">
          <div className="filter-chips" role="group" aria-label="Filter case studies">
            {[
              { id: 'all', label: 'All' },
              { id: 'web-development', label: 'Web Development' },
              { id: 'digital-strategy', label: 'Digital Strategy' },
              { id: 'software-development', label: 'Software Development' }
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                className={`filter-chip ${filter === item.id ? 'active' : ''}`}
                onClick={() => setFilter(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>

          {loading ? (
            <p style={{ color: 'var(--color-ink-muted)' }}>Loading case studies...</p>
          ) : (
            <div className="case-grid">
              {filtered.map((study) => (
                <article key={study.id} className="case-card-new">
                  <div className="work-card-top">
                    <span className="work-category">{study.tag}</span>
                    <span className="live-badge">{study.hardMetric}</span>
                  </div>

                  <div>
                    <h2 style={{ fontSize: '1.35rem', marginBottom: '4px' }}>{study.company}</h2>
                    <p style={{ fontSize: '0.9rem', color: 'var(--color-ink-muted)' }}>{study.hook}</p>
                  </div>

                  <div className="case-psr">
                    <div>
                      <strong>Problem: </strong>
                      <span>{study.challenge || 'Needed a faster, clearer digital presence to capture customer enquiries.'}</span>
                    </div>
                    <div>
                      <strong>Solution: </strong>
                      <span>{study.solution || study.outcome}</span>
                    </div>
                    <div>
                      <strong>Result: </strong>
                      <span>{study.outcome} ({study.hardMetric})</span>
                    </div>
                  </div>

                  <div className="work-card-footer">
                    <div className="stack-pills">
                      {(study.techUsed || []).map((tech, idx) => (
                        <span key={idx} className="stack-pill">{tech}</span>
                      ))}
                    </div>
                    {study.link && (
                      study.link.startsWith('/') ? (
                        <Link to={study.link} className="visit-link">
                          View Project <ArrowUpRight size={15} aria-hidden="true" />
                        </Link>
                      ) : (
                        <a href={study.link} target="_blank" rel="noopener noreferrer" className="visit-link">
                          Visit Live Site <ArrowUpRight size={15} aria-hidden="true" />
                        </a>
                      )
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  )
}
