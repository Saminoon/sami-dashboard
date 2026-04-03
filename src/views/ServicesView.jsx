import React, { useState } from 'react';
import { Badge } from '../components/ui';

const SERVICES = [
  {
    id: 'saas',
    icon: 'chart',
    title: 'SaaS & Dashboard Development',
    tagline: 'From idea to deployed product',
    description: 'Full-stack SaaS applications with beautiful dashboards, authentication, billing, and analytics. Built to scale from day one.',
    accentColor: '#6366f1',
    price: 'From $1,500',
    duration: '2–4 weeks',
    features: [
      'Custom React frontend with polished UI',
      'REST or GraphQL API (Node.js / FastAPI)',
      'PostgreSQL database design & optimisation',
      'JWT auth + role-based access control',
      'Interactive charts & data visualisation',
      'CSV / PDF export functionality',
      'Deployment on Vercel / Railway / AWS',
    ],
    tags: ['React', 'Node.js', 'PostgreSQL'],
    tagVariants: ['indigo', 'indigo', 'green'],
    popular: true,
  },
  {
    id: 'bot',
    icon: 'bot',
    title: 'Telegram Bot & Automation',
    tagline: 'High-ROI · Fast delivery · Recurring value',
    description: 'Custom Telegram bots and automation workflows that save your team hours every week. One of the highest-ROI freelance services available right now.',
    accentColor: '#14b8a6',
    price: 'From $500',
    duration: '3–7 days',
    features: [
      'Custom Telegram bot from scratch',
      'Automated message workflows',
      'Scheduled broadcasts & reminders',
      'CRM / Google Sheets / Slack integration',
      'Payment processing via Telegram',
      'Docker-based deployment',
      '1 month free maintenance',
    ],
    tags: ['Python', 'Telegram API', 'Docker'],
    tagVariants: ['teal', 'teal', 'amber'],
    popular: false,
  },
  {
    id: 'frontend',
    icon: 'layout',
    title: 'Frontend & UI Development',
    tagline: 'Pixel-perfect, performant interfaces',
    description: 'Beautiful, responsive frontends that convert. From landing pages to complex SPAs, every pixel is intentional.',
    accentColor: '#f59e0b',
    price: 'From $800',
    duration: '1–2 weeks',
    features: [
      'React / Next.js development',
      'Responsive design (mobile-first)',
      'Animation & micro-interactions',
      'Performance optimisation (90+ Lighthouse)',
      'Component library setup',
      'CMS integration (Sanity, Contentful)',
    ],
    tags: ['React', 'Next.js', 'Tailwind'],
    tagVariants: ['indigo', 'indigo', 'teal'],
    popular: false,
  },
  {
    id: 'api',
    icon: 'server',
    title: 'API & Backend Systems',
    tagline: 'Solid foundations for your product',
    description: 'Robust, well-documented APIs and backend systems. Whether you need a greenfield build or help scaling an existing system.',
    accentColor: '#f43f5e',
    price: 'From $1,000',
    duration: '1–3 weeks',
    features: [
      'RESTful or GraphQL API design',
      'FastAPI or Node.js / Express',
      'Database architecture & migrations',
      'Redis caching layer',
      'Background jobs & task queues',
      'API documentation (Swagger / Postman)',
      'Rate limiting & security hardening',
    ],
    tags: ['FastAPI', 'Node.js', 'Redis'],
    tagVariants: ['amber', 'indigo', 'rose'],
    popular: false,
  },
];

export default function ServicesView() {
  const [hovered, setHovered] = useState(null);

  return (
    <div>
      <div className="fade-up" style={{ marginBottom: 28 }}>
        <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 20, letterSpacing: '-0.5px', marginBottom: 6 }}>
          Services
        </div>
        <div style={{ fontSize: 13, color: 'var(--text2)' }}>
          Clear scope · Fixed pricing · Fast turnaround. All projects come with clean code, documentation, and post-launch support.
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        {SERVICES.map((s, i) => (
          <ServiceCard
            key={s.id}
            service={s}
            hovered={hovered === s.id}
            onMouseEnter={() => setHovered(s.id)}
            onMouseLeave={() => setHovered(null)}
            delay={i * 0.07}
          />
        ))}
      </div>

      {/* Process strip */}
      <div className="fade-up-4" style={{
        marginTop: 28, padding: '22px 28px',
        background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 14,
      }}>
        <div style={{ fontSize: 12, color: 'var(--text3)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: 18 }}>
          How it works
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 16 }}>
          {PROCESS.map((step, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
              <div style={{
                width: 28, height: 28, borderRadius: 7, flexShrink: 0,
                background: 'var(--bg4)', border: '1px solid var(--border2)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--indigo2)',
              }}>{String(i + 1).padStart(2, '0')}</div>
              <div>
                <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--text)', marginBottom: 3 }}>{step.title}</div>
                <div style={{ fontSize: 11.5, color: 'var(--text3)', lineHeight: 1.5 }}>{step.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ServiceCard({ service, hovered, onMouseEnter, onMouseLeave, delay }) {
  return (
    <div
      className="fade-up"
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      style={{
        background: 'var(--bg2)',
        border: `1px solid ${hovered ? service.accentColor + '35' : 'var(--border)'}`,
        borderRadius: 14, padding: '22px',
        transition: 'border-color 0.2s, transform 0.2s, box-shadow 0.2s',
        transform: hovered ? 'translateY(-2px)' : 'none',
        boxShadow: hovered ? `0 12px 36px ${service.accentColor}20` : 'none',
        position: 'relative',
        animationDelay: `${delay}s`,
      }}
    >
      {service.popular && (
        <div style={{
          position: 'absolute', top: 16, right: 16,
          background: 'var(--indigo)', color: '#fff',
          fontSize: 9, fontFamily: 'var(--font-mono)', fontWeight: 500,
          padding: '3px 8px', borderRadius: 4, textTransform: 'uppercase', letterSpacing: '0.5px',
        }}>Most Popular</div>
      )}

      {/* Icon + title */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
        <div style={{
          width: 40, height: 40, borderRadius: 10, flexShrink: 0,
          background: `${service.accentColor}15`,
          border: `1px solid ${service.accentColor}25`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <ServiceIcon id={service.icon} color={service.accentColor} />
        </div>
        <div>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 14, color: 'var(--text)' }}>{service.title}</div>
          <div style={{ fontSize: 10.5, color: service.accentColor, fontFamily: 'var(--font-mono)', marginTop: 1 }}>{service.tagline}</div>
        </div>
      </div>

      <p style={{ fontSize: 12.5, color: 'var(--text2)', lineHeight: 1.65, marginBottom: 16 }}>
        {service.description}
      </p>

      {/* Features */}
      <div style={{ marginBottom: 16 }}>
        {service.features.map(f => (
          <div key={f} style={{ display: 'flex', alignItems: 'flex-start', gap: 7, marginBottom: 6 }}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke={service.accentColor} strokeWidth="2.5" style={{ marginTop: 2, flexShrink: 0 }}><polyline points="20 6 9 17 4 12"/></svg>
            <span style={{ fontSize: 12, color: 'var(--text2)' }}>{f}</span>
          </div>
        ))}
      </div>

      {/* Tags */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, marginBottom: 16 }}>
        {service.tags.map((t, i) => <Badge key={t} variant={service.tagVariants[i]}>{t}</Badge>)}
      </div>

      {/* Price + duration */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '12px 14px', borderRadius: 8,
        background: `${service.accentColor}08`, border: `1px solid ${service.accentColor}18`,
      }}>
        <div>
          <div style={{ fontSize: 16, fontFamily: 'var(--font-display)', fontWeight: 800, color: service.accentColor }}>{service.price}</div>
          <div style={{ fontSize: 10, color: 'var(--text3)', fontFamily: 'var(--font-mono)' }}>fixed scope</div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--text)' }}>{service.duration}</div>
          <div style={{ fontSize: 10, color: 'var(--text3)', fontFamily: 'var(--font-mono)' }}>delivery</div>
        </div>
      </div>
    </div>
  );
}

function ServiceIcon({ id, color }) {
  const p = { width: 18, height: 18, viewBox: '0 0 24 24', fill: 'none', stroke: color, strokeWidth: 2 };
  if (id === 'chart')  return <svg {...p}><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>;
  if (id === 'bot')    return <svg {...p}><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0110 0v4"/></svg>;
  if (id === 'layout') return <svg {...p}><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/></svg>;
  if (id === 'server') return <svg {...p}><rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/><line x1="6" y1="6" x2="6.01" y2="6"/><line x1="6" y1="18" x2="6.01" y2="18"/></svg>;
  return null;
}

const PROCESS = [
  { title: 'Discovery call',    desc: '30 min free call to scope the project and align on goals.' },
  { title: 'Proposal & quote',  desc: 'Clear fixed-price proposal delivered within 24 hours.' },
  { title: 'Build & iterate',   desc: 'Weekly check-ins, Loom updates, staging link throughout.' },
  { title: 'Launch & handover', desc: 'Full code ownership, documentation, and 30-day support.' },
];
