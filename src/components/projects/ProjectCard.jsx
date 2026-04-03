import React, { useState } from 'react';
import { Badge, StatusPill } from '../ui';

const TAG_COLORS = {
  indigo: 'indigo', amber: 'amber', teal: 'teal',
  rose: 'rose', green: 'green',
};

export default function ProjectCard({ project }) {
  const [hovered, setHovered] = useState(false);
  const isSaas = project.id === 'saas-analytics';

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: 'var(--bg2)',
        border: `1px solid ${hovered ? 'var(--border2)' : `${project.accentColor}25`}`,
        borderRadius: 'var(--r-xl)', overflow: 'hidden',
        transition: 'transform 0.2s, border-color 0.2s, box-shadow 0.2s',
        transform: hovered ? 'translateY(-3px)' : 'translateY(0)',
        boxShadow: hovered ? `0 16px 48px ${project.glowColor}` : 'none',
        cursor: 'default',
      }}
    >
      {/* Banner */}
      <ProjectBanner project={project} isSaas={isSaas} />

      {/* Body */}
      <div style={{ padding: '18px 22px 22px' }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 8 }}>
          <div>
            <h3 style={{
              fontFamily: 'var(--font-display)', fontWeight: 700,
              fontSize: 17, letterSpacing: '-0.3px', color: 'var(--text)',
              marginBottom: 2,
            }}>
              {project.title}
            </h3>
            <span style={{ fontSize: 11, color: 'var(--text3)', fontFamily: 'var(--font-mono)' }}>
              {project.type}
            </span>
          </div>
          <StatusPill status={project.status} />
        </div>

        <p style={{ fontSize: 12.5, color: 'var(--text2)', lineHeight: 1.65, marginBottom: 16 }}>
          {project.description}
        </p>

        {/* Tech tags */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, marginBottom: 16 }}>
          {project.techStack.map(t => (
            <Badge key={t.label} variant={TAG_COLORS[t.color]}>{t.label}</Badge>
          ))}
        </div>

        {/* Features */}
        <div style={{ marginBottom: 16 }}>
          {project.features.map(f => (
            <div key={f} style={{ display: 'flex', alignItems: 'flex-start', gap: 8, marginBottom: 6 }}>
              <span style={{
                width: 4, height: 4, borderRadius: '50%', marginTop: 6, flexShrink: 0,
                background: project.accentColor,
              }} />
              <span style={{ fontSize: 12, color: 'var(--text2)', lineHeight: 1.5 }}>{f}</span>
            </div>
          ))}
        </div>

        {/* Value banner */}
        <div style={{
          borderRadius: 8, padding: '10px 14px',
          background: `${project.accentColor}10`,
          border: `1px solid ${project.accentColor}20`,
        }}>
          <div style={{
            fontSize: 9, fontFamily: 'var(--font-mono)', letterSpacing: '1px',
            textTransform: 'uppercase', opacity: 0.6, marginBottom: 4,
            color: project.accentColor,
          }}>Business Value</div>
          <p style={{ fontSize: 11.5, lineHeight: 1.55, color: `${project.accentColor}dd` }}>
            {project.valueProposition}
          </p>
        </div>
      </div>
    </div>
  );
}

function ProjectBanner({ project, isSaas }) {
  return (
    <div style={{
      height: 145, position: 'relative',
      background: isSaas
        ? 'linear-gradient(135deg,#0d0d1a 0%,#1a1030 40%,#0d1030 100%)'
        : 'linear-gradient(135deg,#0d1a12 0%,#0a1a20 40%,#0d1020 100%)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden',
    }}>
      {/* Grid texture */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: `repeating-linear-gradient(0deg,transparent,transparent 28px,rgba(255,255,255,0.03) 28px,rgba(255,255,255,0.03) 29px),
                          repeating-linear-gradient(90deg,transparent,transparent 28px,rgba(255,255,255,0.03) 28px,rgba(255,255,255,0.03) 29px)`,
      }} />

      {/* Center icon */}
      <div style={{
        width: 52, height: 52, borderRadius: 14,
        background: `linear-gradient(135deg,${project.accentColor},${isSaas ? '#8b5cf6' : '#06b6d4'})`,
        boxShadow: `0 0 40px ${project.glowColor}`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        position: 'relative', zIndex: 1,
      }}>
        {isSaas ? <ChartIcon /> : <BotIcon />}
      </div>

      {/* Mini bar chart decoration */}
      <div style={{
        position: 'absolute', bottom: 12, right: 14,
        display: 'flex', alignItems: 'flex-end', gap: 4,
      }}>
        {[22, 32, 18, 28, 38].map((h, i) => (
          <div key={i} style={{
            width: 6, height: h, borderRadius: 3,
            background: `${project.accentColor}${60 + i * 6}`,
          }} />
        ))}
      </div>

      {/* Year badge */}
      <div style={{
        position: 'absolute', top: 12, left: 14,
        fontSize: 10, fontFamily: 'var(--font-mono)',
        color: `${project.accentColor}aa`,
      }}>
        {project.year}
      </div>
    </div>
  );
}

function ChartIcon() {
  return <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>;
}
function BotIcon() {
  return <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0110 0v4"/></svg>;
}
