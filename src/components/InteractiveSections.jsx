import React, { useState, useEffect } from 'react'
import {
  RotateCw,
  ArrowUpRight,
  Store,
  Factory,
  ShoppingBag,
  Building2,
  Play,
  Check
} from 'lucide-react'
import {
  SOUNDS_FAMILIAR_PROBLEMS,
  SERVICES_LIST,
  WHO_WE_SERVE,
  PROCESS_STEPS,
  HERO_CONVERSATIONS,
  AGENCY_INFO
} from '../data/agencyData'
import BrandLogo from './BrandLogo'

const INDUSTRY_ICONS = {
  store: Store,
  factory: Factory,
  bag: ShoppingBag,
  building: Building2
}

export function HeroChatShowcase() {
  const [activeIdx, setActiveIdx] = useState(0)
  const [msgStep, setMsgStep] = useState(0)
  const [wordCount, setWordCount] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const [isTransitioning, setIsTransitioning] = useState(false)

  const scenario = HERO_CONVERSATIONS[activeIdx] || HERO_CONVERSATIONS[0]
  const totalMessages = scenario.messages.length

  const selectScenario = (idx) => {
    if (idx === activeIdx) return
    setIsTransitioning(true)
    setTimeout(() => {
      setActiveIdx(idx)
      setMsgStep(0)
      setWordCount(0)
      setIsTransitioning(false)
    }, 180)
  }

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReduced) {
      setMsgStep(totalMessages - 1)
      setWordCount(999)
      return undefined
    }

    const currentMsg = scenario.messages[msgStep]
    if (!currentMsg) return undefined

    const words = currentMsg.text.split(' ')

    if (wordCount < words.length) {
      const t = setTimeout(() => {
        setWordCount((c) => c + 1)
      }, 65)
      return () => clearTimeout(t)
    }

    if (msgStep < totalMessages - 1) {
      const t = setTimeout(() => {
        setMsgStep((s) => s + 1)
        setWordCount(0)
      }, 360)
      return () => clearTimeout(t)
    }

    if (!isPaused) {
      const t = setTimeout(() => {
        const nextIdx = (activeIdx + 1) % HERO_CONVERSATIONS.length
        selectScenario(nextIdx)
      }, 2400)
      return () => clearTimeout(t)
    }

    return undefined
  }, [activeIdx, msgStep, wordCount, isPaused, totalMessages, scenario])

  return (
    <div
      className="chat-stage-card"
      aria-label="Customer conversation preview"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="chat-stage-tabs" role="tablist" aria-label="Select conversation scenario">
        <span
          className="chat-tab-indicator"
          style={{ transform: `translateX(${activeIdx * 100}%)` }}
          aria-hidden="true"
        />
        {HERO_CONVERSATIONS.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={activeIdx === idx}
            className={`chat-stage-tab ${activeIdx === idx ? 'active' : ''}`}
            onClick={() => selectScenario(idx)}
          >
            {item.tabLabel}
          </button>
        ))}
      </div>

      <div
        className={`chat-thread ${isTransitioning ? 'chat-thread-fading' : ''}`}
        key={scenario.id}
        aria-live="polite"
      >
        {scenario.messages.slice(0, msgStep + 1).map((msg, idx) => {
          const words = msg.text.split(' ')
          const isCurrent = idx === msgStep
          const isTyping = isCurrent && wordCount < words.length
          const shownText = isCurrent
            ? words.slice(0, wordCount).join(' ')
            : msg.text

          return (
            <div
              key={`${scenario.id}-${idx}`}
              className={`speech-bubble ${msg.sender === 'customer' ? 'bubble-customer' : 'bubble-softappix'}`}
            >
              <span>{shownText || '\u00A0'}</span>
              {isTyping && <span className="typing-caret" aria-hidden="true" />}
            </div>
          )
        })}
      </div>

      <div className="chat-stage-footer">
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontWeight: 600, color: 'var(--color-ink-strong)' }}>
          <span className="live-dot" aria-hidden="true"></span>
          {scenario.outcome}
        </span>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px' }}>{scenario.channel}</span>
      </div>
    </div>
  )
}

const AUTOMATION_MODES = [
  {
    id: 'missed-call',
    label: 'Missed Call',
    trigger: 'Inbound call missed after 3 rings',
    action: 'Instant WhatsApp & SMS sent within 8 sec + Cal.com link',
    sync: 'Logged in Lead Table'
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp Triage',
    trigger: 'Customer asks pricing / timings on WhatsApp',
    action: 'AI collects business type & routes qualified brief to team',
    sync: 'Priority Alert Fired'
  },
  {
    id: 'crm-sync',
    label: 'Sheet & CRM Sync',
    trigger: 'Website brief submitted on softappix.in',
    action: 'Instant Webhook syncs Postgres, Google Sheet & owner chat',
    sync: 'Zero Manual Copy-Paste'
  }
]

const SOFTWARE_MODULES = [
  {
    id: 'owner',
    label: 'Owner Console',
    detail: 'Live view of incoming enquiries, quote status, and daily team follow-ups.'
  },
  {
    id: 'staff',
    label: 'Staff Mobile',
    detail: 'Clean phone interface for updating order dispatch, bookings, and field tasks.'
  },
  {
    id: 'db',
    label: 'Live Supabase',
    detail: 'Role-based permissions, audit history, and automated WhatsApp status alerts.'
  }
]

export function ServicesEditorialShowcase() {
  const [activeId, setActiveId] = useState(SERVICES_LIST[0].id)
  const [autoModeId, setAutoModeId] = useState('missed-call')
  const [simRunning, setSimRunning] = useState(false)
  const [deviceView, setDeviceView] = useState('desktop')
  const [softModId, setSoftModId] = useState('owner')
  const [brandTab, setBrandTab] = useState('kit')

  const activeService = SERVICES_LIST.find((s) => s.id === activeId) || SERVICES_LIST[0]
  const currentAuto = AUTOMATION_MODES.find((m) => m.id === autoModeId) || AUTOMATION_MODES[0]
  const currentSoft = SOFTWARE_MODULES.find((m) => m.id === softModId) || SOFTWARE_MODULES[0]

  const triggerAutoTest = () => {
    setSimRunning(true)
    setTimeout(() => setSimRunning(false), 1100)
  }

  return (
    <div className="services-editorial">
      <div className="services-index" role="tablist" aria-label="Select SoftAppix capability">
        {SERVICES_LIST.map((service) => (
          <button
            key={service.id}
            type="button"
            role="tab"
            aria-selected={activeId === service.id}
            className={`service-index-row ${activeId === service.id ? 'active' : ''}`}
            onClick={() => setActiveId(service.id)}
          >
            <span className="service-index-num">{service.code}</span>
            <div>
              <div className="service-index-title">{service.title}</div>
              <p style={{ fontSize: '0.9rem', color: 'var(--color-ink-body)' }}>{service.outcome}</p>
              <div className="service-index-meta">
                {service.timeline} · {service.quoteMode}
              </div>
            </div>
          </button>
        ))}
      </div>

      <div className="services-stage" aria-live="polite">
        <div className="services-stage-head">
          <div>
            <span style={{ fontFamily: 'var(--font-display)', fontSize: '12px', fontWeight: 700, color: 'var(--color-primary)' }}>
              {activeService.code} · {activeService.timeline}
            </span>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 700 }}>{activeService.title}</h3>
          </div>

          {activeId === 'automations' && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
              {AUTOMATION_MODES.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  className={`sandbox-tab-btn ${autoModeId === m.id ? 'active' : ''}`}
                  onClick={() => setAutoModeId(m.id)}
                >
                  {m.label}
                </button>
              ))}
              <button type="button" className="sim-action-btn" style={{ padding: '5px 10px' }} onClick={triggerAutoTest}>
                <Play size={11} aria-hidden="true" />
                {simRunning ? 'Triggered' : 'Run Flow'}
              </button>
            </div>
          )}

          {activeId === 'web-development' && (
            <div style={{ display: 'flex', gap: '6px' }}>
              <button
                type="button"
                className={`sandbox-tab-btn ${deviceView === 'desktop' ? 'active' : ''}`}
                onClick={() => setDeviceView('desktop')}
              >
                Desktop
              </button>
              <button
                type="button"
                className={`sandbox-tab-btn ${deviceView === 'mobile' ? 'active' : ''}`}
                onClick={() => setDeviceView('mobile')}
              >
                Mobile
              </button>
            </div>
          )}

          {activeId === 'software-mobile' && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
              {SOFTWARE_MODULES.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  className={`sandbox-tab-btn ${softModId === m.id ? 'active' : ''}`}
                  onClick={() => setSoftModId(m.id)}
                >
                  {m.label}
                </button>
              ))}
            </div>
          )}

          {activeId === 'logo-design' && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
              <button
                type="button"
                className={`sandbox-tab-btn ${brandTab === 'kit' ? 'active' : ''}`}
                onClick={() => setBrandTab('kit')}
              >
                Brand Kit
              </button>
              <button
                type="button"
                className={`sandbox-tab-btn ${brandTab === 'lockups' ? 'active' : ''}`}
                onClick={() => setBrandTab('lockups')}
              >
                Logo System
              </button>
              <button
                type="button"
                className={`sandbox-tab-btn ${brandTab === 'bubbles' ? 'active' : ''}`}
                onClick={() => setBrandTab('bubbles')}
              >
                Speech Bubbles
              </button>
            </div>
          )}
        </div>

        {/* Visual Showcase */}
        {activeId === 'logo-design' && brandTab === 'lockups' ? (
          <div className="brand-lockup-grid" style={{ padding: '18px', background: 'var(--color-surface-warm)', borderRadius: '4px', border: '1px solid var(--color-border)' }}>
            <div style={{ background: 'var(--color-bg)', padding: '20px', borderRadius: '4px', border: '1px solid var(--color-border)', display: 'flex', justifyContent: 'center' }}>
              <BrandLogo variant="dark" size={24} />
            </div>
            <div style={{ background: 'var(--color-band-dark)', padding: '20px', borderRadius: '4px', display: 'flex', justifyContent: 'center' }}>
              <BrandLogo variant="light" size={24} />
            </div>
          </div>
        ) : activeId === 'logo-design' && brandTab === 'bubbles' ? (
          <div className="brand-demo-canvas" style={{ background: 'var(--color-surface-warm)', borderRadius: '4px', border: '1px solid var(--color-border)' }}>
            <div className="speech-bubble bubble-customer" style={{ padding: '10px 14px', fontSize: '13px' }}>
              Do you ship a clean SVG logo + website together?
            </div>
            <div className="speech-bubble bubble-softappix" style={{ padding: '10px 14px', fontSize: '13px' }}>
              Yes — geometric mark, type scale, colors, and live code scoped together.
            </div>
          </div>
        ) : (
          <div
            className="services-stage-media"
            style={
              activeId === 'web-development' && deviceView === 'mobile'
                ? { maxWidth: '240px', margin: '0 auto', transition: 'max-width 240ms ease' }
                : { transition: 'max-width 240ms ease' }
            }
          >
            <img
              src={activeService.previewImage}
              alt={`${activeService.title} preview`}
              className="services-stage-img"
              loading="lazy"
            />
          </div>
        )}

        {activeId === 'automations' && (
          <div className="sandbox-readout" style={{ marginTop: 0 }}>
            <strong style={{ color: 'var(--color-ink-strong)' }}>{currentAuto.trigger}: </strong>
            <span>{currentAuto.action}</span>
            <span style={{ marginLeft: '8px', color: 'var(--color-primary)', fontWeight: 600 }}>
              [{simRunning ? 'Live Pulse → Dispatched' : currentAuto.sync}]
            </span>
          </div>
        )}

        {activeId === 'software-mobile' && (
          <div className="sandbox-readout" style={{ marginTop: 0 }}>
            <strong style={{ color: 'var(--color-ink-strong)' }}>{currentSoft.label}: </strong>
            <span>{currentSoft.detail}</span>
          </div>
        )}

        <ul className="editorial-deliverables">
          {activeService.bullets.map((bullet) => (
            <li key={bullet}>
              <span aria-hidden="true">—</span>
              <span>{bullet}</span>
            </li>
          ))}
        </ul>

        <div className="services-stage-footer">
          <span style={{ fontSize: '13px', color: 'var(--color-ink-muted)' }}>
            {activeService.quoteMode}
          </span>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center' }}>
            <a href={AGENCY_INFO.whatsappUrl} target="_blank" rel="noopener noreferrer" className="visit-link">
              WhatsApp Brief
            </a>
            <a href={AGENCY_INFO.calUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary" style={{ padding: '10px 18px', fontSize: '14px' }}>
              Book 15-min Scoping Meet
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

export function DiagnosticWorkbench() {
  const [activeTab, setActiveTab] = useState(0)
  const [mode, setMode] = useState('fix') // 'gap' | 'fix'
  const [raceKey, setRaceKey] = useState(0)
  const [raceProgress, setRaceProgress] = useState({ slow: 18, fast: 96 })
  const [selectedNeed, setSelectedNeed] = useState('Website')
  const [flowStep, setFlowStep] = useState(-1)

  const current = SOUNDS_FAMILIAR_PROBLEMS[activeTab]

  useEffect(() => {
    setRaceProgress({ slow: 8, fast: 12 })
    const t = setTimeout(() => {
      setRaceProgress({ slow: 28, fast: 100 })
    }, 80)
    return () => clearTimeout(t)
  }, [activeTab, raceKey, mode])

  const triggerAutomation = () => {
    setFlowStep(0)
    setTimeout(() => setFlowStep(1), 280)
    setTimeout(() => setFlowStep(2), 560)
    setTimeout(() => setFlowStep(-1), 1500)
  }

  return (
    <div className="workbench-grid">
      <div className="pain-tabs" role="tablist" aria-label="Select common website bottleneck">
        {SOUNDS_FAMILIAR_PROBLEMS.map((item, idx) => (
          <button
            key={item.code}
            type="button"
            role="tab"
            aria-selected={activeTab === idx}
            className={`pain-tab ${activeTab === idx ? 'active' : ''}`}
            onClick={() => setActiveTab(idx)}
          >
            <span className="pain-tab-num">{`0${idx + 1}`}</span>
            <div>
              <h3>{item.title}</h3>
              <p>{item.cost}</p>
            </div>
          </button>
        ))}
      </div>

      <div className="sim-panel" aria-live="polite">
        <div className="sim-topbar">
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--color-ink-muted)' }}>
            {mode === 'fix' ? 'softappix-live-build' : 'legacy-setup'}
          </span>

          <div className="gap-toggle-wrap" role="group" aria-label="Compare bottleneck vs fix">
            <button
              type="button"
              className={`gap-toggle-btn ${mode === 'gap' ? 'active-problem' : ''}`}
              onClick={() => setMode('gap')}
            >
              Old Way
            </button>
            <button
              type="button"
              className={`gap-toggle-btn ${mode === 'fix' ? 'active-fix' : ''}`}
              onClick={() => setMode('fix')}
            >
              With SoftAppix
            </button>
          </div>
        </div>

        {/* Interactive Demo Content per Tab */}
        {activeTab === 0 && (
          <div className="sim-state-row">
            <p style={{ fontSize: '0.9rem', color: 'var(--color-ink-body)' }}>
              {mode === 'fix' ? current.fix : current.problem}
            </p>
            <div className="sim-race-item">
              <div className="sim-race-head">
                <span>Bloated Template (4G Mobile)</span>
                <span style={{ color: 'var(--color-ink-strong)' }}>5.4s · Bounced</span>
              </div>
              <div className="sim-bar-track">
                <div className="sim-bar-fill sim-bar-slow" style={{ width: `${raceProgress.slow}%` }}></div>
              </div>
            </div>
            <div className="sim-race-item">
              <div className="sim-race-head">
                <span>SoftAppix Vite + React Build</span>
                <span style={{ color: 'var(--color-primary)' }}>0.8s · Ready</span>
              </div>
              <div className="sim-bar-track">
                <div className="sim-bar-fill sim-bar-fast" style={{ width: `${raceProgress.fast}%` }}></div>
              </div>
            </div>
            <button
              type="button"
              className="sim-action-btn"
              onClick={() => setRaceKey((k) => k + 1)}
            >
              <RotateCw size={13} aria-hidden="true" />
              Re-run 4G Load Test
            </button>
          </div>
        )}

        {activeTab === 1 && (
          <div className="sim-state-row">
            <p style={{ fontSize: '0.9rem', color: 'var(--color-ink-body)' }}>
              {mode === 'fix' ? current.fix : current.problem}
            </p>
            {mode === 'gap' ? (
              <div className="sim-race-item" style={{ borderColor: 'var(--color-ink-strong)', background: 'var(--color-surface-warm)' }}>
                <div style={{ fontWeight: 700, fontSize: '13px', color: 'var(--color-ink-strong)', marginBottom: '4px' }}>
                  10-Field Contact Form · 14 Unread Emails
                </div>
                <p style={{ fontSize: '12px', color: 'var(--color-ink-muted)' }}>
                  Mobile buyer drops off at field #4 ("Company Revenue") and texts a faster competitor instead.
                </p>
              </div>
            ) : (
              <div className="sim-race-item" style={{ borderColor: 'rgba(234, 88, 12, 0.25)', background: 'var(--color-peach)' }}>
                <div style={{ fontWeight: 700, fontSize: '13px', color: 'var(--color-ink-strong)', marginBottom: '8px' }}>
                  Try the 2-Tap WhatsApp Lead Flow:
                </div>
                <div className="sim-tap-chips" style={{ marginBottom: '12px' }}>
                  {['Website', 'Mobile App', 'Automation', 'Logo'].map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      className={`sim-tap-chip ${selectedNeed === opt ? 'active' : ''}`}
                      onClick={() => setSelectedNeed(opt)}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
                <a
                  href={`https://wa.me/918517072252?text=${encodeURIComponent(`Hi SoftAppix, I need a ${selectedNeed} build.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sim-action-btn"
                >
                  Tap 2: Send “{selectedNeed}” on WhatsApp
                  <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              </div>
            )}
          </div>
        )}

        {activeTab === 2 && (
          <div className="sim-state-row">
            <p style={{ fontSize: '0.9rem', color: 'var(--color-ink-body)' }}>
              {mode === 'fix' ? current.fix : current.problem}
            </p>
            {mode === 'gap' ? (
              <div className="sim-race-item" style={{ borderColor: 'var(--color-ink-strong)', background: 'var(--color-surface-warm)' }}>
                <div style={{ fontWeight: 700, fontSize: '13px', color: 'var(--color-ink-strong)', marginBottom: '8px' }}>
                  Manual Spreadsheet Routine · 15+ hrs/wk lost
                </div>
                <div className="sim-flow-nodes">
                  <div className="sim-flow-box" style={{ background: 'var(--color-bg)', borderColor: 'var(--color-border-strong)', color: 'var(--color-ink-strong)' }}>1. Check Email</div>
                  <div className="sim-flow-box" style={{ background: 'var(--color-bg)', borderColor: 'var(--color-border-strong)', color: 'var(--color-ink-strong)' }}>2. Copy to Sheet</div>
                  <div className="sim-flow-box" style={{ background: 'var(--color-bg)', borderColor: 'var(--color-border-strong)', color: 'var(--color-ink-strong)' }}>3. Reply 6h Late</div>
                </div>
              </div>
            ) : (
              <>
                <div className="sim-flow-nodes">
                  <div className={`sim-flow-box ${flowStep === 0 ? 'active' : ''}`}>01. Form Lead</div>
                  <div className={`sim-flow-box ${flowStep === 1 ? 'active' : ''}`}>02. Postgres Log</div>
                  <div className={`sim-flow-box ${flowStep === 2 ? 'active' : ''}`}>03. WhatsApp Ping</div>
                </div>
                <button type="button" className="sim-action-btn" onClick={triggerAutomation}>
                  <Play size={13} aria-hidden="true" />
                  {flowStep >= 0 ? 'Running Live Flow...' : 'Test Automation Pulse'}
                </button>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export function IndustryBlueprintSwitcher() {
  const [selectedId, setSelectedId] = useState(WHO_WE_SERVE[0].id)
  const active = WHO_WE_SERVE.find((item) => item.id === selectedId) || WHO_WE_SERVE[0]

  return (
    <div>
      <div className="industry-tabs" role="tablist" aria-label="Select business type">
        {WHO_WE_SERVE.map((item) => {
          const IconComp = INDUSTRY_ICONS[item.icon] || Store
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={selectedId === item.id}
              className={`industry-tab ${selectedId === item.id ? 'active' : ''}`}
              onClick={() => setSelectedId(item.id)}
            >
              <IconComp size={16} aria-hidden="true" />
              {item.title}
            </button>
          )
        })}
      </div>

      <div className="industry-stage" aria-live="polite">
        <div>
          <span style={{ fontFamily: 'var(--font-display)', fontSize: '12px', fontWeight: 700, color: 'var(--color-primary)', display: 'block', marginBottom: '6px' }}>
            {active.tag} BLUEPRINT
          </span>
          <h3 style={{ fontSize: '1.65rem', fontWeight: 700, marginBottom: '10px' }}>{active.title}</h3>
          <p style={{ fontSize: '0.95rem', color: 'var(--color-ink-body)', marginBottom: '18px' }}>
            {active.description}
          </p>
          <ul className="editorial-deliverables" style={{ marginBottom: '22px' }}>
            {active.deliverables.map((del) => (
              <li key={del}>
                <span aria-hidden="true">—</span>
                <span>{del}</span>
              </li>
            ))}
          </ul>
          <a
            href={AGENCY_INFO.calUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            Scope {active.title} on 15-min Meet
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>

        <div>
          <div className="industry-media-box">
            <img
              src={active.previewImage}
              alt={active.previewAlt}
              className="industry-media-img"
              loading="lazy"
            />
          </div>
          <div className="industry-metrics-strip">
            {active.previewStats.map((st) => (
              <div key={st.label} className="industry-metric-cell">
                <strong>{st.value}</strong>
                <span>{st.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export function InteractiveTimeline() {
  const [activeIdx, setActiveIdx] = useState(0)
  const activeStep = PROCESS_STEPS[activeIdx]

  return (
    <div>
      <div className="timeline-editorial-rail" role="tablist" aria-label="Project timeline stages">
        {PROCESS_STEPS.map((item, idx) => (
          <button
            key={item.step}
            type="button"
            role="tab"
            aria-selected={activeIdx === idx}
            className={`timeline-editorial-btn ${activeIdx === idx ? 'active' : ''}`}
            onClick={() => setActiveIdx(idx)}
          >
            <span className="process-step-num" style={{ marginBottom: '4px' }}>STEP {item.step} · {item.duration}</span>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.1rem', color: 'var(--color-ink-strong)' }}>
              {item.title}
            </div>
          </button>
        ))}
      </div>

      <div className="timeline-editorial-detail" aria-live="polite">
        <div>
          <h3 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '8px' }}>
            {activeStep.step}. {activeStep.title}
          </h3>
          <p style={{ fontSize: '0.95rem', color: 'var(--color-ink-body)', marginBottom: '18px' }}>
            {activeStep.description}
          </p>
          <a
            href={AGENCY_INFO.calUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="visit-link"
          >
            Book a 15-minute call
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>

        <div style={{ display: 'grid', gap: '12px', borderLeft: '2px solid var(--color-border-strong)', paddingLeft: '18px', fontSize: '0.9rem' }}>
          <div>
            <strong style={{ color: 'var(--color-ink-strong)' }}>What you share: </strong>
            <span style={{ color: 'var(--color-ink-muted)' }}>{activeStep.clientInput}</span>
          </div>
          <div>
            <strong style={{ color: 'var(--color-primary)' }}>What you receive: </strong>
            <span style={{ color: 'var(--color-ink-body)' }}>{activeStep.deliverable}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
