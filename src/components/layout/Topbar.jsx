import React, { useState } from 'react';
import { useRole, ROLES } from '../../context/RoleContext';
import { Badge, Avatar } from '../ui';
import NotificationsPanel from '../ui/NotificationsPanel';

const PAGE_TITLES = {
  overview:  'Overview',
  projects:  'Projects',
  analytics: 'Analytics',
  demos:     'Live Demos',
  services:  'Services',
  contact:   'Contact',
};

export default function Topbar({ activeTab }) {
  const { role, setRole, isAdmin } = useRole();
  const [notifOpen, setNotifOpen] = useState(false);

  return (
    <header style={{
      height: 60, background: 'var(--bg2)',
      borderBottom: '1px solid var(--border)',
      padding: '0 28px',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16,
      position: 'sticky', top: 0, zIndex: 40,
    }}>
      {/* Left */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <h1 style={{
          fontFamily: 'var(--font-display)', fontWeight: 700,
          fontSize: 18, letterSpacing: '-0.3px', color: 'var(--text)',
        }}>
          {PAGE_TITLES[activeTab] ?? 'Dashboard'}
        </h1>
        <Badge variant={isAdmin ? 'indigo' : 'amber'}>
          {isAdmin ? 'Developer View' : 'Client View'}
        </Badge>
      </div>

      {/* Role Toggle */}
      <RoleToggle role={role} setRole={setRole} />

      {/* Right actions */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <IconBtn><SearchIcon /></IconBtn>
        <div style={{ position: 'relative' }}>
          <IconBtn onClick={() => setNotifOpen(o => !o)} active={notifOpen}>
            <div style={{ position: 'relative' }}>
              <BellIcon />
              <span style={{
                position: 'absolute', top: -3, right: -3,
                width: 6, height: 6, borderRadius: '50%',
                background: 'var(--rose)',
              }} />
            </div>
          </IconBtn>
          {notifOpen && <NotificationsPanel onClose={() => setNotifOpen(false)} />}
        </div>
        <Avatar initials="SA" size={32} />
      </div>
    </header>
  );
}

function RoleToggle({ role, setRole }) {
  return (
    <div style={{
      display: 'flex', background: 'var(--bg4)',
      border: '1px solid var(--border2)', borderRadius: 8,
      overflow: 'hidden', gap: 2, padding: 3,
    }}>
      {[ROLES.ADMIN, ROLES.CLIENT].map(r => {
        const active = role === r;
        return (
          <button
            key={r}
            onClick={() => setRole(r)}
            style={{
              padding: '5px 16px', borderRadius: 6,
              fontSize: 12, fontWeight: 500, cursor: 'pointer',
              fontFamily: 'var(--font-mono)', border: 'none',
              background: active ? 'var(--indigo)' : 'transparent',
              color: active ? '#fff' : 'var(--text2)',
              transition: 'all 0.15s',
              textTransform: 'capitalize',
            }}
          >
            {r}
          </button>
        );
      })}
    </div>
  );
}

function IconBtn({ children, onClick, active }) {
  const [hover, setHover] = React.useState(false);
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        width: 34, height: 34, borderRadius: 8,
        background: active || hover ? 'var(--bg3)' : 'var(--bg4)',
        border: `1px solid ${active ? 'var(--border2)' : 'var(--border)'}`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        cursor: 'pointer', transition: 'background 0.15s', color: 'var(--text2)',
      }}
    >
      {children}
    </button>
  );
}

function SearchIcon() {
  return <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>;
}
function BellIcon() {
  return <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 01-3.46 0"/></svg>;
}
