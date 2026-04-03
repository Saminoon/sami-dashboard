/* ── Projects ─────────────────────────────────────────────── */
export const FEATURED_PROJECTS = [
  {
    id: 'saas-analytics',
    title: 'SaaS Analytics Dashboard',
    type: 'Full-stack SaaS',
    tagline: 'Real-time data, beautiful decisions.',
    description:
      'Real-time analytics platform letting businesses visualise sales and operational data with interactive charts, custom filters, and exportable reports — replacing spreadsheet chaos for growing SMBs.',
    status: 'live',
    year: 2024,
    accentColor: '#6366f1',
    glowColor: 'rgba(99,102,241,0.35)',
    valueProposition:
      'Clients save 8–12 hrs/week on manual analysis. Replaces Excel-based reporting for growing SMBs with a polished, multi-tenant SaaS.',
    techStack: [
      { label: 'React',       color: 'indigo' },
      { label: 'Node.js',     color: 'indigo' },
      { label: 'FastAPI',     color: 'amber'  },
      { label: 'Recharts',    color: 'teal'   },
      { label: 'PostgreSQL',  color: 'green'  },
    ],
    features: [
      'JWT authentication + role-based access control',
      'Interactive charts with drill-down data filters',
      'CSV & PDF report export engine',
      'Multi-tenant data isolation per client',
      'Real-time WebSocket data sync',
    ],
  },
  {
    id: 'automation-bot',
    title: 'Automation Bot Platform',
    type: 'Backend / Infrastructure',
    tagline: 'One of the highest-ROI freelance niches.',
    description:
      'End-to-end platform for creating Telegram bots and automating messaging workflows. Businesses pay $500–$3k per bot — plus recurring retainers for maintenance that generate steady monthly MRR.',
    status: 'live',
    year: 2024,
    accentColor: '#14b8a6',
    glowColor: 'rgba(20,184,166,0.35)',
    valueProposition:
      'Telegram bots are booming. Businesses pay $500–$3k per bot. Recurring maintenance retainers add predictable MRR on top of project fees.',
    techStack: [
      { label: 'Python',       color: 'teal'   },
      { label: 'Telegram API', color: 'teal'   },
      { label: 'Redis',        color: 'rose'   },
      { label: 'Docker',       color: 'amber'  },
      { label: 'Node.js',      color: 'green'  },
    ],
    features: [
      'Visual workflow builder for non-technical users',
      'Cron-based scheduled message broadcasts',
      '3rd-party API integrations (CRMs, Sheets, Slack)',
      'Docker-isolated multi-bot hosting',
      'Webhook event processing pipeline',
    ],
  },
];

export const ALL_PROJECTS = [
  { title: 'SaaS Analytics Dashboard', type: 'Full-stack SaaS',    stack: 'React · FastAPI · PostgreSQL',  status: 'live',  year: 2024 },
  { title: 'Automation Bot Platform',  type: 'Backend / Infra',     stack: 'Python · Telegram API · Docker', status: 'live',  year: 2024 },
  { title: 'E-commerce Admin Panel',   type: 'Frontend',            stack: 'Next.js · Prisma · Tailwind',   status: 'done',  year: 2023 },
  { title: 'Real-time Chat App',       type: 'Full-stack',          stack: 'Socket.io · Redis · React',     status: 'done',  year: 2023 },
  { title: 'AI Resume Builder',        type: 'SaaS Tool',           stack: 'React · OpenAI API · Node',     status: 'build', year: 2025 },
  { title: 'CRM Dashboard',            type: 'Frontend',            stack: 'Vue 3 · Pinia · Charts.js',     status: 'done',  year: 2023 },
];

/* ── Metrics ──────────────────────────────────────────────── */
export const KPI_METRICS = [
  { label: 'Total Projects', value: '12',    delta: '+3 this quarter', up: true,  accent: 'indigo', adminOnly: false },
  { label: 'Client Revenue', value: '$24.8k', delta: '+18% YoY',       up: true,  accent: 'amber',  adminOnly: true  },
  { label: 'Bot Messages/Day', value: '847',  delta: 'avg last 30 days', up: true,  accent: 'teal',   adminOnly: false },
  { label: 'Uptime SLA',     value: '99.7%', delta: '30-day rolling',  up: true,  accent: 'rose',   adminOnly: false },
];

/* ── Chart Data ───────────────────────────────────────────── */
export const REVENUE_DATA = [
  { month: 'Jan', revenue: 3200, bots: 800  },
  { month: 'Feb', revenue: 4100, bots: 1100 },
  { month: 'Mar', revenue: 3700, bots: 950  },
  { month: 'Apr', revenue: 5200, bots: 1400 },
  { month: 'May', revenue: 4800, bots: 1250 },
  { month: 'Jun', revenue: 6200, bots: 1800 },
];

export const STACK_DATA = [
  { name: 'React',  value: 38, color: '#6366f1' },
  { name: 'Python', value: 28, color: '#14b8a6' },
  { name: 'Node',   value: 24, color: '#f59e0b' },
  { name: 'Other',  value: 10, color: '#3f3f60' },
];

export const DELIVERY_DATA = [
  { month: 'Jan', projects: 1 }, { month: 'Feb', projects: 2 },
  { month: 'Mar', projects: 1 }, { month: 'Apr', projects: 3 },
  { month: 'May', projects: 2 }, { month: 'Jun', projects: 2 },
  { month: 'Jul', projects: 1 }, { month: 'Aug', projects: 3 },
  { month: 'Sep', projects: 2 }, { month: 'Oct', projects: 2 },
  { month: 'Nov', projects: 3 }, { month: 'Dec', projects: 2 },
];

export const STACK_TREND = [
  { month: 'Q1-23', React: 65, Python: 35, Node: 55 },
  { month: 'Q2-23', React: 72, Python: 48, Node: 60 },
  { month: 'Q3-23', React: 78, Python: 58, Node: 63 },
  { month: 'Q4-23', React: 83, Python: 67, Node: 66 },
  { month: 'Q1-24', React: 88, Python: 74, Node: 70 },
  { month: 'Q2-24', React: 95, Python: 82, Node: 75 },
];

export const SKILLS = [
  { name: 'React / Next.js',    pct: 95, color: '#6366f1' },
  { name: 'Node.js / FastAPI',  pct: 88, color: '#14b8a6' },
  { name: 'Python / Automation',pct: 82, color: '#f59e0b' },
  { name: 'PostgreSQL / Redis', pct: 78, color: '#f43f5e' },
];

export const ACTIVITY_FEED = [
  { icon: 'code',  color: '#6366f1', bg: 'rgba(99,102,241,0.12)',  title: 'Deployed SaaS dashboard v2.1',    time: '2h ago · production',  adminOnly: false },
  { icon: 'bot',   color: '#14b8a6', bg: 'rgba(20,184,166,0.12)',  title: 'Bot workflow · 240 msgs sent',     time: '5h ago · scheduler',    adminOnly: false },
  { icon: 'clock', color: '#f59e0b', bg: 'rgba(245,158,11,0.12)',  title: 'New client inquiry received',      time: '1d ago · contact form', adminOnly: false },
  { icon: 'lock',  color: '#f43f5e', bg: 'rgba(244,63,94,0.12)',   title: 'Env rotation · prod secrets',     time: '2d ago · devops',       adminOnly: true  },
];
