export const AGENCY_INFO = {
  name: 'SoftAppix',
  email: 'softappix@gmail.com',
  phone: '+91 8517072252',
  whatsappUrl: 'https://wa.me/918517072252?text=Hi%20SoftAppix%2C%20I%20would%20like%20to%20start%20a%20project.',
  city: 'Indore, Madhya Pradesh, India',
  socials: [
    { label: 'LinkedIn', href: 'https://linkedin.com' },
    { label: 'Instagram', href: 'https://instagram.com' },
    { label: 'Twitter / X', href: 'https://twitter.com' }
  ]
}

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

export const SERVICES_LIST = [
  {
    id: 'web-development',
    code: '01',
    title: 'Web Development',
    outcome: 'Turn local searches and ad clicks into qualified enquiries with a sub-second website.',
    bullets: [
      'Mobile-first UI built from 360px up with zero layout shift',
      'Direct WhatsApp, call, and Supabase-backed lead forms',
      'Clean technical SEO, Open Graph tags, and Netlify edge hosting'
    ]
  },
  {
    id: 'software-mobile',
    code: '02',
    title: 'Software & Mobile Apps',
    outcome: 'Replace messy spreadsheets and manual tracking with custom apps your team actually uses.',
    bullets: [
      'Cross-platform mobile apps (iOS & Android) and React web portals',
      'Role-based admin dashboards with real-time database sync',
      'Scalable backend APIs engineered for B2B and B2C operations'
    ]
  },
  {
    id: 'automations',
    code: '03',
    title: 'Business Automations',
    outcome: 'Save 15+ hours every week by automating lead follow-ups, reports, and repetitive tasks.',
    bullets: [
      'Instant WhatsApp & email notifications when new leads arrive',
      'Automated CRM, Google Sheets, and invoice workflow triggers',
      'Custom AI assistants for customer triage and catalog queries'
    ]
  },
  {
    id: 'logo-design',
    code: '04',
    title: 'Logo & Brand Design',
    outcome: 'Look established from day one with a crisp, memorable identity built for digital and print.',
    bullets: [
      'Custom geometric wordmarks and scalable SVG app icons',
      'Cohesive color palette and typography system for web & packaging',
      'Ready-to-use social media, visiting card, and pitch assets'
    ]
  }
]

export const LIVE_PROJECTS = [
  {
    id: 'alacrity',
    name: 'Alacrity Enterprises',
    category: 'Web',
    categorySlug: 'web',
    status: 'LIVE',
    summary: 'B2B industrial wholesale & export showcase with searchable product catalogs and direct enquiry capture.',
    metric: '+300% B2B Leads',
    stack: ['HTML5', 'Tailwind CSS', 'JavaScript'],
    url: 'https://alacrityenterprises.com',
    logo: '/assets/alacrity-logo.svg'
  },
  {
    id: 'globaltech',
    name: 'Global Tech Industries',
    category: 'Web',
    categorySlug: 'web',
    status: 'LIVE',
    summary: 'Industrial maintenance & B2B service portal structured for rapid technical evaluation and quote requests.',
    metric: '2.4x Faster Quotes',
    stack: ['HTML5', 'Tailwind CSS', 'SEO'],
    url: 'https://softappix.netlify.app/case-studies',
    logo: '/assets/globaltech-logo.svg'
  },
  {
    id: 'softappix-portal',
    name: 'SoftAppix Lead & Case CMS',
    category: 'Software',
    categorySlug: 'software',
    status: 'LIVE',
    summary: 'Full-stack React + Supabase admin workspace for managing client enquiries and publishing live case studies.',
    metric: '< 24h Lead Triage',
    stack: ['React', 'Vite', 'Supabase'],
    url: '/case-studies',
    internal: true,
    logo: '/assets/logo-placeholder.svg'
  },
  {
    id: 'lead-router',
    name: 'Instant Lead-to-WhatsApp Flow',
    category: 'Automation',
    categorySlug: 'automation',
    status: 'LIVE',
    summary: 'Automated intake pipeline that logs web enquiries into Postgres and routes instant summaries to sales.',
    metric: '100% Lead Capture',
    stack: ['Supabase', 'Webhooks', 'WhatsApp'],
    url: '/#contact',
    internal: true,
    logo: '/assets/favicon-placeholder.svg'
  }
]

export const CLIENT_REVIEWS = [
  {
    id: 1,
    quote: 'SoftAppix rebuilt our wholesale catalog from scratch. International buyers can finally browse our industrial tape specs on mobile and send enquiries in two taps.',
    author: 'Rajesh Sharma',
    role: 'Director, Alacrity Enterprises',
    tag: 'B2B Wholesale • +300% Leads'
  },
  {
    id: 2,
    quote: 'No agency jargon, no delays. They understood our maintenance service model in one call and shipped a clean, fast portal that our enterprise clients trust.',
    author: 'Vikram Patel',
    role: 'Operations Head, Global Tech Industries',
    tag: 'Industrial B2B • Live Portal'
  },
  {
    id: 3,
    quote: 'Our clinic and local store needed a logo, a fast booking page, and WhatsApp automation. SoftAppix delivered all three within two weeks.',
    author: 'Dr. Neha Verma',
    role: 'Founder, Indore Care Clinic',
    tag: 'Local Business • Web + Brand'
  },
  {
    id: 4,
    quote: 'Having one team handle our React dashboard, mobile responsiveness, and automated enquiry alerts saved us months of back-and-forth.',
    author: 'Ankit Joshi',
    role: 'Co-Founder, RetailSync',
    tag: 'Custom Software • Automation'
  }
]

export const STATS_STRIP = [
  { value: '20+', label: 'Projects Shipped' },
  { value: '15+', label: 'Happy Clients' },
  { value: '< 24h', label: 'Reply Time' },
  { value: '99%', label: 'On-Time Delivery' }
]

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Brief',
    description: 'We map your business goal, target buyers, and exact scope in one focused 20-minute call.'
  },
  {
    step: '02',
    title: 'Design',
    description: 'You review clickable mobile & desktop blueprints before we write production code.'
  },
  {
    step: '03',
    title: 'Build',
    description: 'We engineer fast, accessible code, wire up your database/automations, and test at every breakpoint.'
  },
  {
    step: '04',
    title: 'Launch & Support',
    description: 'We deploy to edge hosting, verify SEO & speed, and stay on call for updates and growth.'
  }
]

export const TEAM_MEMBERS = [
  {
    name: 'Aashutosh Kumar',
    role: 'Founder & Lead Full-Stack Engineer',
    bio: 'Leads architecture, React/Node builds, and workflow automations. 20+ projects shipped for local SMBs and B2B exporters.',
    photo: '/assets/founder-placeholder.svg',
    socials: [
      { label: 'Email', href: 'mailto:softappix@gmail.com' },
      { label: 'WhatsApp', href: 'https://wa.me/918517072252' },
      { label: 'LinkedIn', href: 'https://linkedin.com' }
    ]
  },
  {
    name: 'SoftAppix Design & QA Desk',
    role: 'UI/UX, Brand Systems & Automation Specialists',
    bio: 'Dedicated Indore-based specialists crafting logos, mobile-first interfaces, and real-device performance audits.',
    photo: '/assets/logo-placeholder.svg',
    socials: [
      { label: 'Email', href: 'mailto:softappix@gmail.com' },
      { label: 'Instagram', href: 'https://instagram.com' }
    ]
  }
]

export const FALLBACK_CASE_STUDIES = [
  {
    id: 1,
    company: 'Alacrity Enterprises',
    hook: 'B2B Industrial Wholesale & Export Platform',
    challenge: 'Their previous static presence failed to showcase 50+ industrial tape SKUs clearly on mobile, causing international B2B buyers to drop off.',
    solution: 'Engineered a fast, mobile-first catalog website with category filtering, clear spec sheets, and direct enquiry capture.',
    outcome: 'Turned mobile product discovery into qualified wholesale enquiries.',
    hardMetric: '+300% B2B Leads',
    lead_increase: '↑ 300%',
    bounce_rate: '↓ 80%',
    techUsed: ['HTML5', 'Tailwind CSS', 'JavaScript'],
    tag: 'Web Development',
    link: 'https://alacrityenterprises.com'
  },
  {
    id: 2,
    company: 'Global Tech Industries',
    hook: 'Industrial Maintenance & B2B Service Portal',
    challenge: 'Enterprise prospects could not quickly verify service capabilities or request technical evaluations online.',
    solution: 'Built a structured B2B service portal with clear capability matrices and a streamlined quote request workflow.',
    outcome: 'Cut quote turnaround friction and improved buyer trust on first visit.',
    hardMetric: '2.4x Faster Quotes',
    seo_ranking: 'Top 5 Local',
    organic_traffic: '+140%',
    techUsed: ['HTML5', 'Tailwind CSS', 'Technical SEO'],
    tag: 'Digital Strategy',
    link: 'https://softappix.netlify.app/case-studies'
  },
  {
    id: 3,
    company: 'SoftAppix Intake Automation',
    hook: 'Automated Lead Routing & Admin Workspace',
    challenge: 'Local businesses lose up to 60% of leads when form enquiries sit unread in an inbox for hours.',
    solution: 'Built a React + Supabase intake dashboard paired with instant WhatsApp routing for sub-minute response.',
    outcome: 'Every web enquiry is logged, categorized, and ready for immediate follow-up.',
    hardMetric: '< 60s Lead Alert',
    lead_increase: '100% Tracked',
    techUsed: ['React', 'Supabase', 'Webhooks'],
    tag: 'Software Development',
    link: '/#contact'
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
