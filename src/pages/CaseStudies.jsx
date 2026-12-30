import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { supabase } from '../supabaseClient'
import { usePageMeta } from '../utils/usePageMeta'
import TiltCard from '../components/TiltCard'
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

      const LEGACY_SEEDED_METRICS = new Set(['↑ 300%', '↓ 80%', 'Top 3', '↑ 200%', '+300% B2B Leads', '2.4x Faster Quotes'])

      const formatted = (data || []).map((study) => {
        const rawMetric =
          study.lead_increase ||
          study.seo_ranking ||
          study.organic_traffic ||
          study.bounce_rate ||
          ''
        const isLegacySeed = LEGACY_SEEDED_METRICS.has(rawMetric)
        const matchingFallback = FALLBACK_CASE_STUDIES.find(
          (f) => f.company.toLowerCase() === (study.company || '').toLowerCase()
        )

        if (isLegacySeed && matchingFallback) {
          return {
            ...matchingFallback,
            id: study.id
          }
        }

        return {
          ...study,
          previewImage: study.image_url || (matchingFallback ? matchingFallback.previewImage : undefined),
          techUsed: study.tech_used || study.techUsed || [],
          hardMetric: (isLegacySeed ? 'Live Build Breakdown' : rawMetric) || 'Live Production'
        }
      })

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
      <header className="page-intro">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <span>Case Studies</span>
          </div>
          <h1>
            Build Breakdowns. <span className="highlight">No Inflated Metrics.</span>
          </h1>
          <p>
            Honest technical breakdowns of systems we built — verified client case-study numbers are published via our CMS as tracking completes.
          </p>
        </div>
      </header>

      <section className="section-pad" style={{ paddingTop: '32px' }}>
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
                <TiltCard key={study.id} maxTilt={4}>
                  <article className="case-card-new" style={{ height: '100%' }}>
                    {study.previewImage && (
                      <div className="work-preview-frame">
                        <div className="work-preview-bar">
                          <div className="mac-dots" aria-hidden="true">
                            <span></span>
                            <span></span>
                            <span></span>
                          </div>
                        </div>
                        <img
                          src={study.previewImage}
                          alt={`${study.company} project preview`}
                          className="work-preview-img"
                          loading="lazy"
                        />
                      </div>
                    )}
                    <div className="work-title-row">
                      <span className="review-tag">{study.tag}</span>
                      <span className="work-metric">{study.hardMetric}</span>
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
                        <strong>Outcome / Status: </strong>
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
                            View Project <ArrowUpRight size={14} aria-hidden="true" />
                          </Link>
                        ) : (
                          <a href={study.link} target="_blank" rel="noopener noreferrer" className="visit-link">
                            Visit Live Site <ArrowUpRight size={14} aria-hidden="true" />
                          </a>
                        )
                      )}
                    </div>
                  </article>
                </TiltCard>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  )
}
