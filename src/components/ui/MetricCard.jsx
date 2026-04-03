import React from 'react';

const ACCENT_COLORS = {
  indigo: 'var(--indigo)',
  amber:  'var(--amber)',
  teal:   'var(--teal)',
  rose:   'var(--rose)',
  green:  'var(--green)',
};

export default function MetricCard({ label, value, delta, up, accent = 'indigo', hidden }) {
  const color = ACCENT_COLORS[accent] || ACCENT_COLORS.indigo;

  return (
    <div style={{
      background: 'var(--bg2)', border: '1px solid var(--border)',
      borderRadius: 'var(--r-lg)', padding: '18px 20px',
      position: 'relative', overflow: 'hidden',
    }}>
      {/* Accent glow blob */}
      <div style={{
        position: 'absolute', top: -20, right: -20,
        width: 80, height: 80, borderRadius: '50%',
        background: color, opacity: 0.06,
        pointerEvents: 'none',
      }} />

      <div style={{
        fontSize: 11, color: 'var(--text3)',
        textTransform: 'uppercase', letterSpacing: '1px',
        fontFamily: 'var(--font-mono)', marginBottom: 10,
      }}>
        {label}
      </div>

      <div style={{
        fontFamily: 'var(--font-display)', fontWeight: 800,
        fontSize: 26, letterSpacing: '-1px', color: 'var(--text)',
        marginBottom: 6, filter: hidden ? 'blur(6px)' : 'none',
        userSelect: hidden ? 'none' : 'auto',
        transition: 'filter 0.3s',
      }}>
        {hidden ? '████' : value}
      </div>

      <div style={{
        fontSize: 11, fontFamily: 'var(--font-mono)',
        display: 'flex', alignItems: 'center', gap: 4,
        color: up ? 'var(--green)' : 'var(--rose)',
      }}>
        {up ? <ArrowUp /> : <ArrowDown />}
        {delta}
      </div>
    </div>
  );
}

function ArrowUp() {
  return <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="18 15 12 9 6 15"/></svg>;
}
function ArrowDown() {
  return <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="18 9 12 15 6 9"/></svg>;
}
