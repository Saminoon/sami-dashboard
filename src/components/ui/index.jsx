import React from 'react';

/* ── Badge ────────────────────────────────────────────────── */
const BADGE_VARIANTS = {
  indigo: { bg: 'rgba(99,102,241,0.12)',  color: '#a5b4fc', border: 'rgba(99,102,241,0.25)'  },
  amber:  { bg: 'rgba(245,158,11,0.12)',  color: '#fcd34d', border: 'rgba(245,158,11,0.25)'  },
  teal:   { bg: 'rgba(20,184,166,0.12)',  color: '#5eead4', border: 'rgba(20,184,166,0.25)'  },
  rose:   { bg: 'rgba(244,63,94,0.12)',   color: '#fda4af', border: 'rgba(244,63,94,0.25)'   },
  green:  { bg: 'rgba(34,197,94,0.12)',   color: '#86efac', border: 'rgba(34,197,94,0.25)'   },
  live:   { bg: 'rgba(34,197,94,0.12)',   color: '#4ade80', border: 'rgba(34,197,94,0.25)'   },
  done:   { bg: 'rgba(99,102,241,0.12)',  color: '#a5b4fc', border: 'rgba(99,102,241,0.25)'  },
  build:  { bg: 'rgba(245,158,11,0.12)',  color: '#fcd34d', border: 'rgba(245,158,11,0.25)'  },
};

export function Badge({ variant = 'indigo', children, style = {} }) {
  const v = BADGE_VARIANTS[variant] || BADGE_VARIANTS.indigo;
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 4,
      padding: '2px 9px', borderRadius: 20,
      fontSize: 11, fontWeight: 500, fontFamily: 'var(--font-mono)',
      background: v.bg, color: v.color, border: `1px solid ${v.border}`,
      ...style,
    }}>
      {children}
    </span>
  );
}

/* ── PulseDot ─────────────────────────────────────────────── */
export function PulseDot({ color = '#22c55e', size = 7 }) {
  return (
    <span style={{
      display: 'inline-block', width: size, height: size,
      borderRadius: '50%', background: color, flexShrink: 0,
      animation: 'pulse 2s infinite',
    }} />
  );
}

/* ── Card ─────────────────────────────────────────────────── */
export function Card({ children, style = {}, className = '' }) {
  return (
    <div className={className} style={{
      background: 'var(--bg2)', border: '1px solid var(--border)',
      borderRadius: 'var(--r-lg)', padding: '20px',
      ...style,
    }}>
      {children}
    </div>
  );
}

/* ── CardHeader ───────────────────────────────────────────── */
export function CardHeader({ title, subtitle, right }) {
  return (
    <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 18 }}>
      <div>
        <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 14, color: 'var(--text)' }}>{title}</div>
        {subtitle && <div style={{ fontSize: 11, color: 'var(--text3)', marginTop: 3, fontFamily: 'var(--font-mono)' }}>{subtitle}</div>}
      </div>
      {right && <div>{right}</div>}
    </div>
  );
}

/* ── StatusPill ───────────────────────────────────────────── */
const STATUS_MAP = {
  live:  { label: 'Live',      variant: 'live'  },
  done:  { label: 'Complete',  variant: 'done'  },
  build: { label: 'Building',  variant: 'build' },
};
export function StatusPill({ status }) {
  const s = STATUS_MAP[status] || STATUS_MAP.done;
  return <Badge variant={s.variant}>{s.label}</Badge>;
}

/* ── Avatar ───────────────────────────────────────────────── */
export function Avatar({ initials = 'SA', size = 34 }) {
  return (
    <div style={{
      width: size, height: size, borderRadius: 8, flexShrink: 0,
      background: 'linear-gradient(135deg,#6366f1,#8b5cf6)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontFamily: 'var(--font-display)', fontWeight: 800,
      fontSize: size * 0.38, color: '#fff', letterSpacing: '-0.5px',
    }}>
      {initials}
    </div>
  );
}

/* ── SectionHeading ───────────────────────────────────────── */
export function SectionHeading({ title, sub }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
      <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 20, letterSpacing: '-0.5px', color: 'var(--text)' }}>{title}</span>
      {sub && <span style={{ fontSize: 12, color: 'var(--text3)', fontFamily: 'var(--font-mono)' }}>{sub}</span>}
    </div>
  );
}
