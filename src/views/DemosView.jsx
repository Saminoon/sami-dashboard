import React, { useState } from 'react';
import { Card, CardHeader, Badge, StatusPill } from '../components/ui';

const DEMOS = [
  {
    id: 'saas',
    title: 'SaaS Analytics Dashboard',
    description: 'Full interactive demo with live charts, data filters, user authentication, and report export. Experience the real product.',
    url: 'https://demo.sami.dev/saas',
    status: 'live',
    accentColor: '#6366f1',
    glowColor: 'rgba(99,102,241,0.3)',
    tags: ['React', 'FastAPI', 'PostgreSQL'],
    tagVariants: ['indigo', 'amber', 'green'],
    stats: [
      { label: 'Uptime', value: '99.7%' },
      { label: 'Avg Load', value: '1.2s' },
      { label: 'Users', value: '240+' },
    ],
    features: ['Interactive charts', 'Data export', 'Role-based access', 'Real-time sync'],
    preview: 'saas',
  },
  {
    id: 'bot',
    title: 'Automation Bot Platform',
    description: 'Live bot demo — send a message to the Telegram bot and watch the workflow automation execute in real time.',
    url: 'https://t.me/sami_demo_bot',
    status: 'live',
    accentColor: '#14b8a6',
    glowColor: 'rgba(20,184,166,0.3)',
    tags: ['Python', 'Telegram API', 'Docker'],
    tagVariants: ['teal', 'teal', 'amber'],
    stats: [
      { label: 'Messages/day', value: '847' },
      { label: 'Uptime', value: '99.9%' },
      { label: 'Bots hosted', value: '12' },
    ],
    features: ['Workflow automation', 'Scheduled broadcasts', 'API integrations', 'Multi-bot hosting'],
    preview: 'bot',
  },
  {
    id: 'ecommerce',
    title: 'E-commerce Admin Panel',
    description: 'Admin panel demo with product management, order tracking, inventory system and analytics.',
    url: '#',
    status: 'done',
    accentColor: '#f59e0b',
    glowColor: 'rgba(245,158,11,0.25)',
    tags: ['Next.js', 'Prisma', 'Tailwind'],
    tagVariants: ['indigo', 'teal', 'amber'],
    stats: [
      { label: 'Products', value: '1.2k' },
      { label: 'Orders', value: '340' },
      { label: 'Revenue', value: '$48k' },
    ],
    features: ['Product management', 'Order tracking', 'Inventory alerts', 'Sales reports'],
    preview: 'ecommerce',
  },
];

export default function DemosView() {
  const [active, setActive] = useState(null);

  return (
    <div>
      <div className="fade-up" style={{ marginBottom: 24 }}>
        <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 20, letterSpacing: '-0.5px', marginBottom: 6 }}>
          Live Demos
        </div>
        <div style={{ fontSize: 13, color: 'var(--text2)' }}>
          Click any card to expand details, or hit the launch button to open the live demo.
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {DEMOS.map((demo, i) => (
          <DemoCard
            key={demo.id}
            demo={demo}
            expanded={active === demo.id}
            onToggle={() => setActive(active === demo.id ? null : demo.id)}
            delay={i * 0.07}
          />
        ))}
      </div>
    </div>
  );
}

function DemoCard({ demo, expanded, onToggle, delay }) {
  return (
    <div
      className="fade-up"
      style={{
        background: 'var(--bg2)',
        border: `1px solid ${expanded ? demo.accentColor + '40' : 'var(--border)'}`,
        borderRadius: 14,
        overflow: 'hidden',
        transition: 'border-color 0.2s, box-shadow 0.2s',
        boxShadow: expanded ? `0 8px 40px ${demo.glowColor}` : 'none',
        animationDelay: `${delay}s`,
      }}
    >
      {/* Header row */}
      <div
        onClick={onToggle}
        style={{
          padding: '18px 22px',
          display: 'flex', alignItems: 'center', gap: 16,
          cursor: 'pointer',
        }}
      >
        {/* Icon */}
        <div style={{
          width: 46, height: 46, borderRadius: 12, flexShrink: 0,
          background: `linear-gradient(135deg, ${demo.accentColor}, ${demo.accentColor}99)`,
          boxShadow: expanded ? `0 0 20px ${demo.glowColor}` : 'none',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          transition: 'box-shadow 0.2s',
        }}>
          <DemoIcon id={demo.id} />
        </div>

        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{
            fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 15,
            color: 'var(--text)', marginBottom: 4,
          }}>{demo.title}</div>
          <div style={{ fontSize: 12, color: 'var(--text2)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {demo.description}
          </div>
        </div>

        {/* Stats strip */}
        <div style={{ display: 'flex', gap: 20, flexShrink: 0 }}>
          {demo.stats.map(s => (
            <div key={s.label} style={{ textAlign: 'center' }}>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 15, color: demo.accentColor }}>{s.value}</div>
              <div style={{ fontSize: 10, color: 'var(--text3)', fontFamily: 'var(--font-mono)' }}>{s.label}</div>
            </div>
          ))}
        </div>

        <StatusPill status={demo.status} />

        <ChevronIcon expanded={expanded} />
      </div>

      {/* Expanded content */}
      {expanded && (
        <div style={{
          borderTop: `1px solid ${demo.accentColor}20`,
          padding: '20px 22px',
          display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20,
        }}>
          {/* Features */}
          <div>
            <div style={{ fontSize: 11, color: 'var(--text3)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: 12 }}>
              Key Features
            </div>
            {demo.features.map(f => (
              <div key={f} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                <span style={{ width: 4, height: 4, borderRadius: '50%', background: demo.accentColor, flexShrink: 0 }} />
                <span style={{ fontSize: 13, color: 'var(--text2)' }}>{f}</span>
              </div>
            ))}
          </div>

          {/* Tags + Launch */}
          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <div style={{ fontSize: 11, color: 'var(--text3)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: 10 }}>
                Tech Stack
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {demo.tags.map((t, i) => (
                  <Badge key={t} variant={demo.tagVariants[i]}>{t}</Badge>
                ))}
              </div>
            </div>

            <a
              href={demo.url}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex', alignItems: 'center', gap: 8,
                padding: '10px 20px', borderRadius: 8, marginTop: 16,
                background: demo.accentColor, color: '#fff',
                fontSize: 13, fontWeight: 600, fontFamily: 'var(--font-display)',
                textDecoration: 'none', border: 'none', cursor: 'pointer',
                transition: 'opacity 0.15s', alignSelf: 'flex-start',
              }}
              onMouseEnter={e => e.currentTarget.style.opacity = '0.85'}
              onMouseLeave={e => e.currentTarget.style.opacity = '1'}
            >
              <ExternalIcon />
              Launch Demo
            </a>
          </div>
        </div>
      )}
    </div>
  );
}

function DemoIcon({ id }) {
  const p = { width: 22, height: 22, viewBox: '0 0 24 24', fill: 'none', stroke: '#fff', strokeWidth: 2 };
  if (id === 'saas')      return <svg {...p}><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>;
  if (id === 'bot')       return <svg {...p}><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0110 0v4"/></svg>;
  if (id === 'ecommerce') return <svg {...p}><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 001.63 1.61l9.72 1.12a2 2 0 002.23-1.86L23 6H6"/></svg>;
  return null;
}

function ChevronIcon({ expanded }) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--text3)" strokeWidth="2"
      style={{ transform: expanded ? 'rotate(180deg)' : 'rotate(0)', transition: 'transform 0.2s', flexShrink: 0 }}>
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );
}

function ExternalIcon() {
  return <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>;
}
