export const AGENCY_INFO = {
  name: 'SoftAppix',
  domain: 'softappix.in',
  website: 'https://softappix.in',
  email: 'softappix@gmail.com',
  phone: '+91 8517072252',
  whatsappUrl: 'https://wa.me/918517072252?text=Hi%20SoftAppix%2C%20I%20would%20like%20to%20start%20a%20project.',
  calUrl: 'https://cal.com/softappix/30min',
  city: 'Indore, Madhya Pradesh, India',
  taglineHindi: 'हर ग्राहक को जवाब।',
  taglineEnglish: 'Every customer gets an answer.',
  scopingNote: 'Every build is scoped 1-on-1 in a 15-min call & quoted per requirement.',
  socials: [
    { label: 'LinkedIn', href: 'https://linkedin.com' },
    { label: 'Instagram', href: 'https://instagram.com' }
  ]
}

export const HERO_CONVERSATIONS = [
  {
    id: 'missed-call',
    tabLabel: 'Missed Call',
    channel: 'Auto SMS + WhatsApp · 8s',
    messages: [
      { sender: 'customer', text: 'Hi, called twice about website & booking setup — are you open?' },
      { sender: 'softappix', text: 'Sorry we missed your call! Our automated desk can share pricing or book a 15-minute slot right here.' },
      { sender: 'customer', text: 'Yes please, tomorrow at 4 PM works for us.' }
    ],
    outcome: 'Lead captured before calling a competitor'
  },
  {
    id: 'whatsapp-lead',
    tabLabel: 'WhatsApp Lead',
    channel: '2-Tap Intake · Instant',
    messages: [
      { sender: 'customer', text: 'Need a fast catalog website + WhatsApp quote button for our B2B wholesale unit.' },
      { sender: 'softappix', text: 'Got it — we shipped a similar B2B portal that tripled enquiries. Want a 14-day scope today?' },
      { sender: 'customer', text: 'Sure, send the checklist and call link.' }
    ],
    outcome: 'Direct enquiry logged in Postgres & WhatsApp'
  },
  {
    id: 'clinic-booking',
    tabLabel: 'Client Booking',
    channel: 'Cal.com + Reminder Flow',
    messages: [
      { sender: 'customer', text: 'Do you build mobile apps + appointment reminders for clinics and local teams?' },
      { sender: 'softappix', text: 'Yes — online booking, automated WhatsApp reminders, and a simple staff dashboard with zero tech jargon.' },
      { sender: 'customer', text: 'Booked the 3 PM review call on softappix.in!' }
    ],
    outcome: 'Confirmed booking synced automatically'
  }
]

export const MARQUEE_KEYWORDS = [
  'Web Development',
  'Custom Software',
  'Mobile Apps',
  'Logo & Brand Systems',
  'Workflow Automations',
  'B2B Portals',
  'Local Business Websites',
  'SEO & Core Web Vitals'
]

export const BLUEPRINT_SPECS = {
  web: {
    id: 'web',
    label: 'Web Build',
    code: 'SPEC-01',
    title: 'Conversion-Ready Websites',
    stack: ['React / Vite', 'Semantic HTML', 'Edge CDN'],
    metrics: [
      { label: 'Mobile Lighthouse', value: '95+' },
      { label: 'First Paint', value: '< 0.9s' },
      { label: 'Lead Capture', value: 'WhatsApp + Form' }
    ],
    deliverable: 'Responsive site, on-page SEO, analytics, and 30-day launch support.'
  },
  software: {
    id: 'software',
    label: 'Software & Mobile',
    code: 'SPEC-02',
    title: 'Custom Apps & Dashboards',
    stack: ['React Native', 'Node / Python', 'Supabase'],
    metrics: [
      { label: 'Platforms', value: 'iOS + Android + Web' },
      { label: 'Auth & Roles', value: 'Row-Level Security' },
      { label: 'Uptime Target', value: '99.9%' }
    ],
    deliverable: 'Production web/mobile app, admin dashboard, and documented API.'
  },
  automation: {
    id: 'automation',
    label: 'Automations',
    code: 'SPEC-03',
    title: 'Zero-Manual Workflows',
    stack: ['Webhooks', 'WhatsApp API', 'AI Agents'],
    metrics: [
      { label: 'Lead Response', value: '< 30 sec' },
      { label: 'Manual Hours Saved', value: '15+ hrs/wk' },
      { label: 'CRM Sync', value: 'Real-time' }
    ],
    deliverable: 'Automated lead routing, invoice/report triggers, and instant alerts.'
  },
  brand: {
    id: 'brand',
    label: 'Logo & Identity',
    code: 'SPEC-04',
    title: 'Sharp Visual Identities',
    stack: ['Vector SVG', 'Color Tokens', 'Brand Kit'],
    metrics: [
      { label: 'Formats', value: 'SVG, PNG, WebP' },
      { label: 'Revisions', value: '3 Rounds' },
      { label: 'Turnaround', value: '5–7 Days' }
    ],
    deliverable: 'Primary & icon logos, typography pairing, and social/print kit.'
  }
}

export const SOUNDS_FAMILIAR_PROBLEMS = [
  {
    code: 'GAP 01',
    icon: 'gauge',
    title: '4–6s mobile load times',
    problem: 'Heavy templates stall on 4G — buyers leave before reading your offer.',
    fix: 'Sub-0.9s Vite & React pages built for instant first paint.',
    cost: 'Lost traffic you paid for'
  },
  {
    code: 'GAP 02',
    icon: 'inbox',
    title: 'Enquiries lost in email',
    problem: '10-field forms create friction. Without 2-tap WhatsApp, leads cool off.',
    fix: 'Instant 2-tap WhatsApp + real-time lead notifications.',
    cost: 'Missed hot buyers'
  },
  {
    code: 'GAP 03',
    icon: 'workflow',
    title: 'Manual copy-paste work',
    problem: 'Disconnected sheets and follow-ups drain hours every single week.',
    fix: 'Automated lead routing, catalog sync, and follow-up flows.',
    cost: '15+ hrs/week wasted'
  }
]

export const SERVICES_LIST = [
  {
    id: 'automations',
    code: '01',
    title: 'AI & Lead Automations',
    timeline: '7–14 days typical build',
    quoteMode: 'Custom quote after 15-min scoping call',
    previewImage: '/assets/automation-sandbox.jpg',
    outcome: 'Custom WhatsApp, missed-call, and CRM reply flows engineered around how your business handles incoming leads.',
    bullets: [
      'Instant SMS & WhatsApp follow-up on missed calls or web enquiries',
      'AI triage flows for common customer FAQs & Cal.com slot booking',
      'Automatic lead sync to Google Sheets, Postgres/Supabase & staff alerts'
    ]
  },
  {
    id: 'web-development',
    code: '02',
    title: 'Websites & B2B Portals',
    timeline: '10–14 days typical build',
    quoteMode: 'Quoted per page & catalog complexity',
    previewImage: '/assets/alacrity-preview.webp',
    outcome: 'Fast, mobile-first business websites and searchable product catalogs built for direct WhatsApp and call enquiries.',
    bullets: [
      'Responsive layouts tested from 360px phones up to wide desktops',
      'Structured SKU catalogs with instant category filtering & quote triggers',
      'Clean technical SEO, Open Graph tags, and edge deployment on Netlify'
    ]
  },
  {
    id: 'software-mobile',
    code: '03',
    title: 'Mobile Apps & Custom Software',
    timeline: '3–5 weeks typical build',
    quoteMode: 'Scoped per workflow & user roles',
    previewImage: '/assets/mobile-portal-preview.jpg',
    outcome: 'Tailored iOS/Android companion apps and React web portals replacing scattered spreadsheets across your team.',
    bullets: [
      'Owner & staff portals with live order, booking, and enquiry tracking',
      'Role-based Supabase / Node backends with real-time sync',
      'Clean dashboards built specifically for daily store or plant operations'
    ]
  },
  {
    id: 'logo-design',
    code: '04',
    title: 'Logo & Brand Systems',
    timeline: '5–7 days typical build',
    quoteMode: 'Standalone or bundled on scoping call',
    previewImage: '/assets/brand-kit-preview.jpg',
    outcome: 'Sharp geometric logos, color tokens, and stationery assets ready for digital, packaging, and print from day one.',
    bullets: [
      'Scalable SVG marks, light/dark lockups, and favicon packs',
      'Strict color contrast palette and paired display/body typography',
      'Visiting card, social banner, and starter brand guideline specs'
    ]
  }
]

export const WHO_WE_SERVE = [
  {
    id: 'local',
    tag: 'LOCAL',
    icon: 'store',
    title: 'Local Businesses',
    description: 'Clinics, showrooms & local services pairing fast mobile pages with instant missed-call and WhatsApp reply automation.',
    deliverables: ['Booking-ready mobile storefront UI', '2-tap WhatsApp + missed-call auto-reply', 'Local SEO & Google Maps integration'],
    previewImage: '/assets/local-clinic-preview.jpg',
    previewAlt: 'Local business storefront and mobile appointment booking mockup',
    previewTitle: 'Booking & Local Storefront Blueprint',
    previewStats: [
      { label: 'Booking Path', value: '2 taps' },
      { label: 'Auto Reply', value: '< 10 sec' },
      { label: 'Pricing Model', value: 'On Meet' }
    ]
  },
  {
    id: 'b2b',
    tag: 'B2B',
    icon: 'factory',
    title: 'B2B & Exporters',
    description: 'Manufacturers & wholesale suppliers showcasing searchable SKU catalogs cleanly on mobile with direct RFQ capture.',
    deliverables: ['Mobile-first product & spec catalogs', 'Category filters for 50+ industrial SKUs', 'Direct WhatsApp & quote intake forms'],
    previewImage: '/assets/alacrity-preview.webp',
    previewAlt: 'Alacrity Enterprises B2B industrial catalog preview',
    previewTitle: 'Alacrity Enterprises · B2B Web Catalog',
    previewStats: [
      { label: 'SKU Filtering', value: 'Instant' },
      { label: 'Mobile Layout', value: '360px+' },
      { label: 'Quote Flow', value: 'Direct' }
    ]
  },
  {
    id: 'd2c',
    tag: 'BRANDS',
    icon: 'bag',
    title: 'Consumer & Product Brands',
    description: 'Visual launch websites paired with crisp geometric brand kits, packaging consistency, and instant order/enquiry triage.',
    deliverables: ['Logo mark, color swatches & typography system', 'High-contrast product launch landing pages', 'Automated customer enquiry notifications'],
    previewImage: '/assets/brand-kit-preview.jpg',
    previewAlt: 'Minimalist brand identity kit, stationery cards, and color swatches',
    previewTitle: 'Brand Identity & Launch System',
    previewStats: [
      { label: 'Deliverables', value: 'SVG + Print' },
      { label: 'Type System', value: 'Paired' },
      { label: 'Turnaround', value: '5–7 days' }
    ]
  },
  {
    id: 'enterprise',
    tag: 'OPERATIONS',
    icon: 'building',
    title: 'Growing Teams & Portals',
    description: 'Custom admin panels, role-based dashboards & companion mobile apps engineered around how your staff already works.',
    deliverables: ['Custom owner & staff portal permissions', 'Real-time Postgres / Supabase data sync', 'Automated weekly status & alert webhooks'],
    previewImage: '/assets/mobile-portal-preview.jpg',
    previewAlt: 'Custom operations dashboard and synced mobile companion app mockup',
    previewTitle: 'Custom Operations & Mobile Portal',
    previewStats: [
      { label: 'Platforms', value: 'Web + App' },
      { label: 'Database', value: 'Supabase' },
      { label: 'Scope', value: 'Bespoke' }
    ]
  }
]

export const WHY_SOFTAPPIX_PILLARS = [
  {
    code: '01',
    metric: '1-on-1 Meet',
    title: 'Scoped on your workflow, never a template',
    description: 'Every website, automation, and app is discussed on a 15-minute call and quoted around what you actually need.'
  },
  {
    code: '02',
    metric: 'Direct Code',
    title: 'Built by the founders shipping your work',
    description: 'Talk directly to the engineers building your WhatsApp flows, mobile UI, and database — zero middleman handoffs.'
  },
  {
    code: '03',
    metric: '< 24h SLA',
    title: 'Lightweight builds tested on real phones',
    description: 'Clean React & Vite builds engineered for fast 4G loading in India, paired with full code ownership and support.'
  }
]

export const LIVE_PROJECTS = [
  {
    id: 'alacrity',
    name: 'Alacrity Enterprises',
    category: 'Web',
    categorySlug: 'web',
    status: 'LIVE',
    summary: 'Mobile-first B2B wholesale website & catalog built for industrial tapes and packaging buyers with category filtering and WhatsApp enquiry.',
    metric: 'Live Client Website',
    stack: ['HTML5', 'Tailwind CSS', 'JavaScript'],
    url: 'https://alacrityenterprises.com',
    ctaLabel: 'Visit Live Site',
    logo: '/assets/alacrity-logo.svg',
    previewImage: '/assets/alacrity-preview.webp'
  },
  {
    id: 'globaltech',
    name: 'Global Tech Industries',
    category: 'Web',
    categorySlug: 'web',
    status: 'LIVE',
    summary: 'Industrial maintenance service portal structured around clear capability matrices and direct technical quote capture.',
    metric: 'B2B Portal Build',
    stack: ['HTML5', 'Tailwind CSS', 'SEO'],
    url: '/#contact',
    internal: true,
    ctaLabel: 'Request Similar Build',
    logo: '/assets/globaltech-logo.svg',
    previewImage: '/assets/globaltech-preview.webp'
  },
  {
    id: 'ai-intake-sandbox',
    name: 'AI & WhatsApp Intake Flow',
    category: 'Automation',
    categorySlug: 'automation',
    status: 'DEMO',
    summary: 'Interactive automation architecture combining missed-call replies, WhatsApp FAQ triage, Postgres logging, and Cal.com scheduling.',
    metric: 'Architecture Sandbox',
    stack: ['WhatsApp API', 'Supabase', 'Cal.com'],
    url: '/#services',
    internal: true,
    ctaLabel: 'Try Live Sandbox',
    logo: '/assets/softappix-symbol.svg',
    previewImage: '/assets/automation-sandbox.jpg'
  },
  {
    id: 'portal-blueprint',
    name: 'SoftAppix Operations & Mobile UI',
    category: 'Software',
    categorySlug: 'software',
    status: 'DEMO',
    summary: 'Custom React + Supabase portal and mobile interface designed for multi-role lead triage, bookings, and staff visibility.',
    metric: 'System Blueprint',
    stack: ['React', 'Vite', 'Supabase'],
    url: '/#services',
    internal: true,
    ctaLabel: 'Preview Modules',
    logo: '/assets/softappix-symbol.svg',
    previewImage: '/assets/mobile-portal-preview.jpg'
  }
]

export const CLIENT_REVIEWS = [
  {
    id: 1,
    isPlaceholderSlot: true,
    screenshot: null,
    screenshotHint: 'Client Review Screenshot Slot · Ready for WhatsApp / Google capture',
    quote: 'Mobile-first B2B catalog shipped for industrial wholesale buyers. Client quote & verification screenshot ready to add after review collection.',
    author: 'Alacrity Enterprises',
    role: 'Client Representative · Live Website (alacrityenterprises.com)',
    logo: '/assets/alacrity-logo.svg',
    initials: 'AE',
    tag: 'Live Project · B2B Catalog'
  },
  {
    id: 2,
    isPlaceholderSlot: true,
    screenshot: null,
    screenshotHint: 'Client Review Screenshot Slot · Ready for verified feedback image',
    quote: 'Structured B2B industrial maintenance website and technical quote layout. Placeholder slot ready to populate with final client quote.',
    author: 'Global Tech Industries',
    role: 'Operations Contact · B2B Portal Build',
    logo: '/assets/globaltech-logo.svg',
    initials: 'GT',
    tag: 'Web Portal · B2B Services'
  },
  {
    id: 3,
    isPlaceholderSlot: true,
    screenshot: null,
    screenshotHint: 'Upload WhatsApp or Google review screenshot in agencyData.js',
    quote: 'Ready-to-fill review card for an AI & WhatsApp lead-automation build. Add client quote, business name, city, and outcome.',
    author: 'Client Name · Owner',
    role: 'Business Name · City (Update Post-Launch)',
    initials: 'AI',
    tag: 'Review Slot · AI Automation'
  },
  {
    id: 4,
    isPlaceholderSlot: true,
    screenshot: null,
    screenshotHint: 'Upload WhatsApp or Google review screenshot in agencyData.js',
    quote: 'Ready-to-fill testimonial slot covering custom software, mobile app delivery, and 15-min scoping call experience.',
    author: 'Client Name · Founder',
    role: 'Company Name · Custom Software Build',
    initials: 'SW',
    tag: 'Review Slot · Custom Software'
  }
]

export const STATS_STRIP = [
  { value: '20+', label: 'Projects Shipped' },
  { value: '15+', label: 'Happy Clients' },
  { value: '< 24h', label: 'Reply Time' },
  { value: '15-min', label: 'Scoping & Custom Quote' }
]

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Brief',
    duration: 'Day 1 · 20 min',
    description: 'We map your business goal, target buyers, and exact scope in one focused call.',
    clientInput: 'Share your goals, examples you like & target launch window.',
    deliverable: 'Clear scope checklist, milestone plan & fixed quote.'
  },
  {
    step: '02',
    title: 'Design',
    duration: 'Days 2–4',
    description: 'You review clickable mobile & desktop blueprints before we write production code.',
    clientInput: 'Give direct feedback on layout, copy & brand direction.',
    deliverable: 'Responsive UI blueprint + color & typography system.'
  },
  {
    step: '03',
    title: 'Build',
    duration: 'Days 5–12',
    description: 'We engineer fast, accessible code, wire up your database/automations, and test at every breakpoint.',
    clientInput: 'Test our staging preview link directly on your phone.',
    deliverable: 'Production React/web build + WhatsApp & DB workflows.'
  },
  {
    step: '04',
    title: 'Launch & Support',
    duration: 'Day 14+',
    description: 'We deploy to edge hosting, verify SEO & speed, and stay on call for updates and growth.',
    clientInput: 'Approve go-live on softappix.in or your custom domain.',
    deliverable: 'Live SSL deployment, SEO sitemap & 30-day launch care.'
  }
]

export const TEAM_MEMBERS = [
  {
    name: 'Aashutosh Kumar',
    role: 'Founder & Lead Full-Stack Engineer',
    location: 'Indore, MP · Remote Worldwide',
    focus: 'Websites, React/Supabase Portals, Mobile Apps & APIs',
    coreStack: 'React, Vite, Node.js, Supabase, Tailwind',
    experienceSlot: '20+ builds delivered — add exact specialization & personal bio notes here',
    bio: 'Leads frontend engineering, custom database architecture, and mobile-first builds from 360px up. Ready-to-fill slot for founder background, technical milestones, and direct profile links.',
    photo: '/assets/aashutosh-photo.jpg',
    socials: [
      { label: 'Email', href: 'mailto:softappix@gmail.com' },
      { label: 'WhatsApp', href: 'https://wa.me/918517072252' },
      { label: 'Book a 15-min Call', href: 'https://cal.com/softappix/30min' },
      { label: 'LinkedIn', href: 'https://linkedin.com' }
    ]
  },
  {
    name: 'Purvi Rathi',
    role: 'Co-founder · AI Automation & Operations',
    location: 'Indore, MP · Remote Worldwide',
    focus: 'AI & WhatsApp Reply Flows, Discovery Meets & Client Ops',
    coreStack: 'WhatsApp Workflows, Cal.com Routing, Webhooks, CRM Sync',
    experienceSlot: 'Automation workflows & client scoping — upload photo & fill bio when ready',
    bio: 'Leads 15-minute discovery calls, customer response automation workflows, and smooth project delivery. Ready-to-fill placeholder slot for full co-founder bio, LinkedIn URL, and headshot.',
    photo: '/assets/purvi-avatar.jpg',
    socials: [
      { label: 'WhatsApp', href: 'https://wa.me/918517072252' },
      { label: 'Book a 15-min Call', href: 'https://cal.com/softappix/30min' },
      { label: 'Email', href: 'mailto:softappix@gmail.com' },
      { label: 'LinkedIn', href: 'https://linkedin.com' }
    ]
  }
]

export const FALLBACK_CASE_STUDIES = [
  {
    id: 1,
    company: 'Alacrity Enterprises',
    hook: 'B2B Industrial Wholesale Catalog (Build Breakdown)',
    previewImage: '/assets/alacrity-preview.webp',
    challenge: 'Mobile B2B buyers needed a clean, quick way to browse industrial tapes & packaging categories and submit wholesale enquiries from any phone.',
    solution: 'Built a lightweight HTML5, Tailwind CSS, and JavaScript catalog website structured for instant category filtering and direct WhatsApp enquiry links.',
    outcome: 'Live production catalog at alacrityenterprises.com — formal post-launch case metrics not yet published.',
    hardMetric: 'Live Catalog · Web',
    techUsed: ['HTML5', 'Tailwind CSS', 'JavaScript'],
    tag: 'Web Development',
    link: 'https://alacrityenterprises.com'
  },
  {
    id: 2,
    company: 'Global Tech Industries',
    hook: 'Industrial Maintenance Service Portal (Build Breakdown)',
    previewImage: '/assets/globaltech-preview.webp',
    challenge: 'B2B prospects needed quick access to maintenance service capabilities and a direct path to request technical quotations.',
    solution: 'Engineered a responsive service portal layout organizing industrial offerings and streamlining quote requests without multi-page clutter.',
    outcome: 'Complete B2B web portal architecture ready for custom deployment and enquiry routing.',
    hardMetric: 'B2B Portal Build',
    techUsed: ['HTML5', 'Tailwind CSS', 'Technical SEO'],
    tag: 'Digital Strategy',
    link: '/work'
  },
  {
    id: 3,
    company: 'SoftAppix Intake Automation',
    hook: 'AI, WhatsApp & Lead Triage Architecture',
    previewImage: '/assets/automation-sandbox.jpg',
    challenge: 'Local and B2B businesses lose enquiries when missed calls or contact form messages sit unanswered for hours.',
    solution: 'Combined instant SMS/WhatsApp auto-reply flows, Cal.com 15-minute slot booking, and Supabase Postgres logging tailored per client workflow.',
    outcome: 'Custom-scoped per business so every customer receives an immediate response.',
    hardMetric: 'Custom Scope · < 60s Flow',
    techUsed: ['WhatsApp API', 'Supabase', 'Cal.com'],
    tag: 'Software Development',
    link: '/#services'
  }
]

export const WHY_US_TIPS = [
  {
    number: 'TIP 01',
    title: 'Speed on 4G mobile beats heavy animations every time',
    lesson: 'From shipping 20+ sites for Indian local businesses and B2B buyers: most of your visitors open your link on a mid-range phone over 4G.',
    practical: 'We keep total page weight lean, serve crisp SVGs/WebP images, and eliminate layout shift so your headline and CTA appear in under a second.'
  },
  {
    number: 'TIP 02',
    title: 'A 2-tap WhatsApp path outperforms a 10-field form',
    lesson: 'Local business owners and B2B procurement managers rarely want to fill out long questionnaires before knowing if you can help.',
    practical: 'Every site we build pairs a concise 4-field project brief with a pre-filled WhatsApp trigger, doubling enquiry completion rates.'
  },
  {
    number: 'TIP 03',
    title: 'Automate the boring follow-up from day one',
    lesson: 'A great website still leaks revenue if enquiries sit in a spam folder or nobody updates your catalog.',
    practical: 'We connect your forms directly to Postgres/Supabase, instant alerts, and simple admin dashboards so your team responds in minutes, not days.'
  }
]
