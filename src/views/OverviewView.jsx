import React from 'react';
import { useRole } from '../context/RoleContext';
import { Card, CardHeader, Badge, PulseDot } from '../components/ui';
import MetricCard from '../components/ui/MetricCard';
import SkillBar from '../components/ui/SkillBar';
import RevenueChart from '../components/charts/RevenueChart';
import StackChart from '../components/charts/StackChart';
import { KPI_METRICS, SKILLS, ACTIVITY_FEED } from '../data/portfolioData';
import { StatusPill } from '../components/ui';

export default function OverviewView() {
  const { isAdmin } = useRole();

  return (
    <div>
      {/* Client notice banner */}
      {!isAdmin && (
        <div className="fade-up" style={{
          background: 'rgba(245,158,11,0.06)', border: '1px solid rgba(245,158,11,0.18)',
          borderRadius: 10, padding: '14px 18px', marginBottom: 20,
          display: 'flex', alignItems: 'flex-start', gap: 12,
        }}>
          <div style={{
            width: 32, height: 32, borderRadius: 8,
            background: 'rgba(245,158,11,0.12)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
          }}>
            <EyeIcon />
          </div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 500, color: '#fcd34d', marginBottom: 3 }}>
              Client / Guest Preview
            </div>
            <div style={{ fontSize: 12, color: 'rgba(253,230,138,0.65)' }}>
              You're viewing a curated snapshot. Internal metrics, deployment configs and admin tools are hidden.
            </div>
          </div>
        </div>
      )}

      {/* Admin quick-tools */}
      {isAdmin && (
        <div className="fade-up" style={{
          display: 'grid', gridTemplateColumns: 'repeat(3,1fr)',
          gap: 10, marginBottom: 20,
        }}>
          {ADMIN_TOOLS.map(tool => (
            <AdminToolBtn key={tool.label} tool={tool} />
          ))}
        </div>
      )}

      {/* KPI Metrics */}
      <div className="fade-up-1" style={{
        display: 'grid', gridTemplateColumns: 'repeat(4,1fr)',
        gap: 14, marginBottom: 22,
      }}>
        {KPI_METRICS.map(m => (
          <MetricCard
            key={m.label}
            {...m}
            hidden={m.adminOnly && !isAdmin}
          />
        ))}
      </div>

      {/* Charts row */}
      <div className="fade-up-2" style={{ display: 'grid', gridTemplateColumns: '1.6fr 1fr', gap: 14, marginBottom: 22 }}>
        <Card>
          <CardHeader
            title="Revenue Pipeline"
            subtitle="6-month trend · mock data"
            right={
              <Badge variant="live">
                <PulseDot size={5} />
                Live
              </Badge>
            }
          />
          <RevenueChart />
        </Card>
        <Card>
          <CardHeader title="Stack Distribution" subtitle="by usage across projects" />
          <StackChart />
        </Card>
      </div>

      {/* Bottom row */}
      <div className="fade-up-3" style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 14 }}>
        {/* Skills */}
        <Card>
          <CardHeader title="Core Skills" />
          {SKILLS.map(s => <SkillBar key={s.name} {...s} />)}
        </Card>

        {/* Activity */}
        <Card>
          <CardHeader title="Recent Activity" />
          {ACTIVITY_FEED.filter(a => isAdmin || !a.adminOnly).map((item, i) => (
            <ActivityItem key={i} item={item} />
          ))}
        </Card>

        {/* System / Health */}
        <Card>
          <CardHeader title={isAdmin ? 'System Stats' : 'Service Health'} />
          {isAdmin ? <AdminStats /> : <ClientStats />}
        </Card>
      </div>
    </div>
  );
}

/* ── Sub-components ───────────────────────────────────────── */
function ActivityItem({ item }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'flex-start', gap: 10,
      padding: '10px 0', borderBottom: '1px solid var(--border)',
    }}>
      <div style={{
        width: 28, height: 28, borderRadius: 7,
        background: item.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
      }}>
        <ActivityIcon type={item.icon} color={item.color} />
      </div>
      <div>
        <div style={{ fontSize: 12.5, color: 'var(--text)', marginBottom: 2 }}>{item.title}</div>
        <div style={{ fontSize: 10.5, color: 'var(--text3)', fontFamily: 'var(--font-mono)' }}>{item.time}</div>
      </div>
    </div>
  );
}

function AdminStats() {
  const rows = [
    { label: 'Docker containers', sub: '4 running · 0 stopped', status: 'live' },
    { label: 'Redis cache',       sub: '142 MB · 0.3ms latency',status: 'live' },
    { label: 'PostgreSQL',        sub: '88 active queries',      status: 'live' },
  ];
  return (
    <>
      {rows.map(r => (
        <div key={r.label} style={{ display: 'flex', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid var(--border)' }}>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 12.5, color: 'var(--text)', marginBottom: 2 }}>{r.label}</div>
            <div style={{ fontSize: 10.5, color: 'var(--text3)', fontFamily: 'var(--font-mono)' }}>{r.sub}</div>
          </div>
          <StatusPill status={r.status} />
        </div>
      ))}
    </>
  );
}

function ClientStats() {
  const rows = [
    { label: 'Availability',        value: '99.7%',  variant: 'live'  },
    { label: 'Avg response time',   value: '120ms',  variant: 'done'  },
    { label: 'Open support tickets',value: '0',      variant: 'build' },
  ];
  return (
    <>
      {rows.map(r => (
        <div key={r.label} style={{ display: 'flex', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid var(--border)' }}>
          <div style={{ flex: 1, fontSize: 12.5, color: 'var(--text)' }}>{r.label}</div>
          <Badge variant={r.variant}>{r.value}</Badge>
        </div>
      ))}
    </>
  );
}

function AdminToolBtn({ tool }) {
  const [hover, setHover] = React.useState(false);
  return (
    <button
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        background: hover ? 'var(--bg4)' : 'var(--bg3)',
        border: `1px solid ${hover ? 'var(--border2)' : 'var(--border)'}`,
        borderRadius: 10, padding: 14,
        display: 'flex', alignItems: 'center', gap: 10,
        cursor: 'pointer', transition: 'all 0.15s', textAlign: 'left',
        color: 'var(--text2)',
      }}
    >
      <span style={{ color: 'var(--indigo2)', width: 18, height: 18 }}>{tool.icon}</span>
      <span style={{ fontSize: 12.5, fontFamily: 'var(--font-body)' }}>{tool.label}</span>
    </button>
  );
}

/* ── Icon helpers ─────────────────────────────────────────── */
function ActivityIcon({ type, color }) {
  const p = { width: 13, height: 13, viewBox: '0 0 24 24', fill: 'none', stroke: color, strokeWidth: 2 };
  if (type === 'code')  return <svg {...p}><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>;
  if (type === 'bot')   return <svg {...p}><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/></svg>;
  if (type === 'clock') return <svg {...p}><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>;
  if (type === 'lock')  return <svg {...p}><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0110 0v4"/></svg>;
  return null;
}

function EyeIcon() {
  return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fcd34d" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>;
}

const ADMIN_TOOLS = [
  { label: 'Deploy Pipeline', icon: <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg> },
  { label: 'Bot Webhooks',    icon: <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="3"/><path d="M19.07 4.93a10 10 0 010 14.14M4.93 4.93a10 10 0 000 14.14"/></svg> },
  { label: 'Env Variables',   icon: <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg> },
];
