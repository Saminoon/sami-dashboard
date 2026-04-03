import React from 'react';
import { useRole } from '../../context/RoleContext';
import { Avatar, Badge, PulseDot } from '../ui';

const NAV_ITEMS = [
  {
    section: 'Main',
    items: [
      { id: 'overview',  label: 'Overview',   icon: <GridIcon /> },
      { id: 'projects',  label: 'Projects',   icon: <CodeIcon /> },
      { id: 'analytics', label: 'Analytics',  icon: <BarIcon />  },
    ],
  },
  {
    section: 'Work',
    items: [
      { id: 'demos',   label: 'Live Demos',  icon: <GlobeIcon />, badge: { text: '2', variant: 'green' } },
      { id: 'services',label: 'Services',    icon: <CheckIcon /> },
      { id: 'contact', label: 'Contact',     icon: <ChatIcon />,  dot: true },
    ],
  },
];

export default function Sidebar({ activeTab, onTabChange }) {
  const { role, isAdmin } = useRole();

  return (
    <aside style={{
      width: 220, background: 'var(--bg2)',
      borderRight: '1px solid var(--border)',
      display: 'flex', flexDirection: 'column',
      position: 'fixed', top: 0, left: 0,
      height: '100vh', zIndex: 50,
    }}>
      {/* Logo */}
      <div style={{ padding: '24px 20px 20px', borderBottom: '1px solid var(--border)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 32, height: 32, background: 'var(--indigo)', borderRadius: 8,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 14, color: '#fff',
          }}>S</div>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 16, letterSpacing: '-0.3px' }}>
            sami<span style={{ color: 'var(--indigo2)' }}>.dev</span>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: '8px 0', overflowY: 'auto' }}>
        {NAV_ITEMS.map(group => (
          <div key={group.section}>
            <div style={{
              padding: '16px 20px 6px',
              fontSize: 10, fontWeight: 600, letterSpacing: '1.5px',
              color: 'var(--text3)', textTransform: 'uppercase',
              fontFamily: 'var(--font-mono)',
            }}>{group.section}</div>
            {group.items.map(item => {
              const isActive = activeTab === item.id;
              return (
                <NavItem
                  key={item.id}
                  item={item}
                  active={isActive}
                  onClick={() => onTabChange(item.id)}
                />
              );
            })}
          </div>
        ))}
      </nav>

      {/* Footer user card */}
      <div style={{ padding: '16px 12px', borderTop: '1px solid var(--border)' }}>
        <div style={{
          display: 'flex', alignItems: 'center', gap: 10,
          padding: 10, background: 'var(--bg3)', borderRadius: 10, cursor: 'pointer',
        }}>
          <Avatar initials="SA" size={34} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--text)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              Sami Alharbi
            </div>
            <div style={{ fontSize: 11, color: 'var(--text3)', fontFamily: 'var(--font-mono)' }}>
              {isAdmin ? 'admin · full-stack' : 'guest · view only'}
            </div>
          </div>
          <Badge variant={isAdmin ? 'indigo' : 'amber'} style={{ fontSize: 9, padding: '1px 6px' }}>
            {isAdmin ? 'DEV' : 'CLI'}
          </Badge>
        </div>
      </div>
    </aside>
  );
}

function NavItem({ item, active, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        display: 'flex', alignItems: 'center', gap: 10,
        width: '100%', margin: '1px 12px', padding: '9px 12px',
        width: 'calc(100% - 24px)',
        borderRadius: 8, cursor: 'pointer', border: 'none',
        background: active ? 'rgba(99,102,241,0.1)' : 'transparent',
        color: active ? '#a5b4fc' : 'var(--text2)',
        borderWidth: active ? 1 : 0,
        borderStyle: 'solid',
        borderColor: active ? 'rgba(99,102,241,0.25)' : 'transparent',
        fontSize: 13.5, fontFamily: 'var(--font-body)',
        transition: 'all 0.15s', textAlign: 'left',
      }}
      onMouseEnter={e => { if (!active) { e.currentTarget.style.background = 'var(--bg4)'; e.currentTarget.style.color = 'var(--text)'; }}}
      onMouseLeave={e => { if (!active) { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--text2)'; }}}
    >
      <span style={{ width: 16, height: 16, flexShrink: 0, opacity: active ? 1 : 0.7 }}>{item.icon}</span>
      <span style={{ flex: 1 }}>{item.label}</span>
      {item.badge && <Badge variant={item.badge.variant} style={{ fontSize: 9, padding: '1px 6px' }}>{item.badge.text}</Badge>}
      {item.dot && <PulseDot size={6} />}
    </button>
  );
}

/* ── Icons ────────────────────────────────────────────────── */
function GridIcon() {
  return <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>;
}
function CodeIcon() {
  return <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>;
}
function BarIcon() {
  return <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>;
}
function GlobeIcon() {
  return <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M8.56 2.75c4.37 6.03 6.02 9.42 8.03 17.72m2.54-15.38c-3.72 4.35-8.94 5.66-16.88 5.85m19.5 1.9c-3.5-.93-6.63-.82-8.94 0-2.58.92-5.01 2.86-7.44 6.32"/></svg>;
}
function CheckIcon() {
  return <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"/></svg>;
}
function ChatIcon() {
  return <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/></svg>;
}
