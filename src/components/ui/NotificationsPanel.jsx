import React, { useRef, useEffect } from 'react';
import { Badge } from '../ui';

const NOTIFICATIONS = [
  {
    id: 1, type: 'inquiry', unread: true,
    title: 'New project inquiry',
    body: 'A client is interested in a Telegram bot for their e-commerce store.',
    time: '2 min ago',
    color: '#6366f1', bg: 'rgba(99,102,241,0.12)',
  },
  {
    id: 2, type: 'deploy', unread: true,
    title: 'Deploy successful',
    body: 'SaaS Dashboard v2.1 deployed to production on Railway.',
    time: '2h ago',
    color: '#22c55e', bg: 'rgba(34,197,94,0.12)',
  },
  {
    id: 3, type: 'bot', unread: true,
    title: 'Bot milestone reached',
    body: 'Automation platform hit 1,000 messages processed today.',
    time: '5h ago',
    color: '#14b8a6', bg: 'rgba(20,184,166,0.12)',
  },
  {
    id: 4, type: 'review', unread: false,
    title: 'Client left a review',
    body: '"Sami delivered exactly what we needed, fast and clean code. 5/5"',
    time: '1d ago',
    color: '#f59e0b', bg: 'rgba(245,158,11,0.12)',
  },
  {
    id: 5, type: 'system', unread: false,
    title: 'SSL certificate renewed',
    body: 'All domains renewed automatically. Next renewal in 90 days.',
    time: '2d ago',
    color: '#8b8fa8', bg: 'rgba(139,143,168,0.12)',
  },
  {
    id: 6, type: 'inquiry', unread: false,
    title: 'Follow-up from Ahmed',
    body: 'Replied to your proposal. Ready to start next Monday.',
    time: '3d ago',
    color: '#6366f1', bg: 'rgba(99,102,241,0.12)',
  },
];

export default function NotificationsPanel({ onClose }) {
  const panelRef = useRef(null);

  // Close on outside click
  useEffect(() => {
    function handle(e) {
      if (panelRef.current && !panelRef.current.contains(e.target)) onClose();
    }
    document.addEventListener('mousedown', handle);
    return () => document.removeEventListener('mousedown', handle);
  }, [onClose]);

  const unreadCount = NOTIFICATIONS.filter(n => n.unread).length;

  return (
    <div
      ref={panelRef}
      style={{
        position: 'absolute', top: 46, right: 0,
        width: 360, zIndex: 100,
        background: 'var(--bg2)',
        border: '1px solid var(--border2)',
        borderRadius: 14,
        boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
        overflow: 'hidden',
        animation: 'fadeUp 0.18s ease both',
      }}
    >
      {/* Header */}
      <div style={{
        padding: '14px 18px 12px',
        borderBottom: '1px solid var(--border)',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 14, color: 'var(--text)' }}>
            Notifications
          </span>
          {unreadCount > 0 && (
            <Badge variant="rose" style={{ fontSize: 9, padding: '1px 6px' }}>{unreadCount} new</Badge>
          )}
        </div>
        <button
          onClick={onClose}
          style={{
            background: 'none', border: 'none', cursor: 'pointer',
            color: 'var(--text3)', padding: 4, borderRadius: 4,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        </button>
      </div>

      {/* List */}
      <div style={{ maxHeight: 400, overflowY: 'auto' }}>
        {NOTIFICATIONS.map((n, i) => (
          <NotifItem key={n.id} notif={n} isLast={i === NOTIFICATIONS.length - 1} />
        ))}
      </div>

      {/* Footer */}
      <div style={{
        padding: '10px 18px', borderTop: '1px solid var(--border)',
        display: 'flex', justifyContent: 'center',
      }}>
        <button style={{
          background: 'none', border: 'none', cursor: 'pointer',
          fontSize: 12, color: 'var(--indigo2)', fontFamily: 'var(--font-mono)',
        }}>
          Mark all as read
        </button>
      </div>
    </div>
  );
}

function NotifItem({ notif, isLast }) {
  const [hover, setHover] = React.useState(false);
  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        display: 'flex', gap: 12, padding: '12px 18px',
        borderBottom: isLast ? 'none' : '1px solid var(--border)',
        background: hover ? 'var(--bg4)' : notif.unread ? 'rgba(99,102,241,0.03)' : 'transparent',
        cursor: 'pointer', transition: 'background 0.12s',
        position: 'relative',
      }}
    >
      {/* Unread dot */}
      {notif.unread && (
        <span style={{
          position: 'absolute', top: 16, left: 8,
          width: 5, height: 5, borderRadius: '50%', background: 'var(--indigo)',
        }} />
      )}

      {/* Icon */}
      <div style={{
        width: 34, height: 34, borderRadius: 9, flexShrink: 0,
        background: notif.bg,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <NotifIcon type={notif.type} color={notif.color} />
      </div>

      {/* Content */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{
          fontSize: 13, fontWeight: notif.unread ? 500 : 400,
          color: notif.unread ? 'var(--text)' : 'var(--text2)',
          marginBottom: 3,
        }}>{notif.title}</div>
        <div style={{
          fontSize: 11.5, color: 'var(--text3)', lineHeight: 1.5,
          overflow: 'hidden', textOverflow: 'ellipsis',
          display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical',
        }}>{notif.body}</div>
        <div style={{ fontSize: 10.5, color: 'var(--text3)', fontFamily: 'var(--font-mono)', marginTop: 4 }}>
          {notif.time}
        </div>
      </div>
    </div>
  );
}

function NotifIcon({ type, color }) {
  const p = { width: 15, height: 15, viewBox: '0 0 24 24', fill: 'none', stroke: color, strokeWidth: 2 };
  if (type === 'inquiry') return <svg {...p}><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/></svg>;
  if (type === 'deploy')  return <svg {...p}><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>;
  if (type === 'bot')     return <svg {...p}><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0110 0v4"/></svg>;
  if (type === 'review')  return <svg {...p}><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>;
  if (type === 'system')  return <svg {...p}><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>;
  return null;
}
