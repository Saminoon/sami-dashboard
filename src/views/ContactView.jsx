import React, { useState } from 'react';
import { Badge } from '../components/ui';

const CONTACT_LINKS = [
  { label: 'Email',    value: 'sami@sami.dev',         icon: 'mail',     color: '#6366f1', href: 'mailto:sami@sami.dev' },
  { label: 'Telegram', value: '@sami_dev',              icon: 'telegram', color: '#14b8a6', href: 'https://t.me/sami_dev' },
  { label: 'GitHub',   value: 'github.com/sami',        icon: 'github',   color: '#8b8fa8', href: 'https://github.com' },
  { label: 'LinkedIn', value: 'linkedin.com/in/sami',   icon: 'linkedin', color: '#0ea5e9', href: 'https://linkedin.com' },
];

const SERVICE_OPTIONS = [
  'SaaS / Dashboard Development',
  'Telegram Bot & Automation',
  'Frontend / UI Development',
  'API & Backend Systems',
  'Other / Not sure yet',
];

export default function ContactView() {
  const [form, setForm] = useState({ name: '', email: '', service: '', budget: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = e => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    await new Promise(r => setTimeout(r, 1200));
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <div>
      <div className="fade-up" style={{ marginBottom: 28 }}>
        <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 20, letterSpacing: '-0.5px', marginBottom: 6 }}>
          Contact
        </div>
        <div style={{ fontSize: 13, color: 'var(--text2)' }}>
          Available for freelance projects · Usually replies within a few hours.
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: 20 }}>

        {/* Left column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>

          {/* Availability card */}
          <div className="fade-up" style={{
            background: 'var(--bg2)', border: '1px solid rgba(34,197,94,0.25)',
            borderRadius: 14, padding: '20px 22px',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
              <span style={{
                width: 8, height: 8, borderRadius: '50%', background: '#22c55e',
                animation: 'pulse 2s infinite', flexShrink: 0,
              }} />
              <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 14, color: 'var(--text)' }}>
                Available for Projects
              </span>
            </div>
            <p style={{ fontSize: 12.5, color: 'var(--text2)', lineHeight: 1.65, marginBottom: 14 }}>
              Currently accepting new clients. Typical project starts within 1–2 weeks of agreement.
            </p>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <Badge variant="green">Open to work</Badge>
              <Badge variant="indigo">Full-stack</Badge>
              <Badge variant="teal">Automation</Badge>
            </div>
          </div>

          {/* Contact links */}
          <div className="fade-up-1" style={{
            background: 'var(--bg2)', border: '1px solid var(--border)',
            borderRadius: 14, padding: '20px 22px',
          }}>
            <div style={{ fontSize: 11, color: 'var(--text3)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: 14 }}>
              Reach out directly
            </div>
            {CONTACT_LINKS.map(link => (
              <ContactLink key={link.label} link={link} />
            ))}
          </div>

          {/* Response time */}
          <div className="fade-up-2" style={{
            background: 'var(--bg2)', border: '1px solid var(--border)',
            borderRadius: 14, padding: '18px 22px',
          }}>
            <div style={{ fontSize: 11, color: 'var(--text3)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: 14 }}>
              Response times
            </div>
            {[
              { method: 'Email',    time: '< 4 hours',  color: '#6366f1' },
              { method: 'Telegram', time: '< 1 hour',   color: '#14b8a6' },
              { method: 'LinkedIn', time: '< 24 hours', color: '#0ea5e9' },
            ].map(r => (
              <div key={r.method} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                <span style={{ fontSize: 12.5, color: 'var(--text2)' }}>{r.method}</span>
                <span style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: r.color }}>{r.time}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right — form */}
        <div className="fade-up-1" style={{
          background: 'var(--bg2)', border: '1px solid var(--border)',
          borderRadius: 14, padding: '24px 26px',
        }}>
          {submitted ? (
            <SuccessState />
          ) : (
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 15, color: 'var(--text)', marginBottom: 4 }}>
                Send a message
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                <Field label="Your name" name="name" placeholder="John Smith" value={form.name} onChange={handleChange} required />
                <Field label="Email" name="email" type="email" placeholder="john@company.com" value={form.email} onChange={handleChange} required />
              </div>

              <div>
                <label style={labelStyle}>Service needed</label>
                <select
                  name="service"
                  value={form.service}
                  onChange={handleChange}
                  style={{ ...inputStyle, appearance: 'none', cursor: 'pointer' }}
                  required
                >
                  <option value="">Select a service…</option>
                  {SERVICE_OPTIONS.map(o => <option key={o} value={o}>{o}</option>)}
                </select>
              </div>

              <div>
                <label style={labelStyle}>Budget range</label>
                <select name="budget" value={form.budget} onChange={handleChange} style={{ ...inputStyle, appearance: 'none', cursor: 'pointer' }}>
                  <option value="">Select budget…</option>
                  <option>Under $500</option>
                  <option>$500 – $1,500</option>
                  <option>$1,500 – $5,000</option>
                  <option>$5,000+</option>
                </select>
              </div>

              <div>
                <label style={labelStyle}>Tell me about your project</label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="What are you building? What's the deadline? Any specific requirements?"
                  required
                  rows={5}
                  style={{ ...inputStyle, resize: 'vertical', minHeight: 110, lineHeight: 1.6 }}
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                style={{
                  padding: '12px 24px', borderRadius: 9, border: 'none',
                  background: loading ? 'var(--bg4)' : 'var(--indigo)',
                  color: '#fff', fontSize: 13.5, fontWeight: 600,
                  fontFamily: 'var(--font-display)', cursor: loading ? 'not-allowed' : 'pointer',
                  transition: 'background 0.15s, opacity 0.15s',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                }}
                onMouseEnter={e => { if (!loading) e.currentTarget.style.opacity = '0.88'; }}
                onMouseLeave={e => { e.currentTarget.style.opacity = '1'; }}
              >
                {loading ? (
                  <>
                    <span style={{ width: 14, height: 14, border: '2px solid rgba(255,255,255,0.3)', borderTopColor: '#fff', borderRadius: '50%', animation: 'spin 0.7s linear infinite' }} />
                    Sending…
                  </>
                ) : (
                  <>
                    <SendIcon />
                    Send message
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

function Field({ label, name, type = 'text', placeholder, value, onChange, required }) {
  return (
    <div>
      <label style={labelStyle}>{label}</label>
      <input
        type={type} name={name} placeholder={placeholder}
        value={value} onChange={onChange} required={required}
        style={inputStyle}
      />
    </div>
  );
}

function ContactLink({ link }) {
  const [hover, setHover] = useState(false);
  return (
    <a
      href={link.href} target="_blank" rel="noopener noreferrer"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        display: 'flex', alignItems: 'center', gap: 12,
        padding: '10px 12px', borderRadius: 8, marginBottom: 6,
        background: hover ? 'var(--bg4)' : 'transparent',
        textDecoration: 'none', transition: 'background 0.15s',
        border: `1px solid ${hover ? 'var(--border2)' : 'transparent'}`,
      }}
    >
      <div style={{
        width: 32, height: 32, borderRadius: 8, flexShrink: 0,
        background: `${link.color}15`, border: `1px solid ${link.color}25`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <ContactIcon id={link.icon} color={link.color} />
      </div>
      <div>
        <div style={{ fontSize: 11, color: 'var(--text3)', fontFamily: 'var(--font-mono)', marginBottom: 1 }}>{link.label}</div>
        <div style={{ fontSize: 12.5, color: 'var(--text)' }}>{link.value}</div>
      </div>
    </a>
  );
}

function SuccessState() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: 320, gap: 16, textAlign: 'center' }}>
      <div style={{
        width: 56, height: 56, borderRadius: '50%',
        background: 'rgba(34,197,94,0.12)', border: '1px solid rgba(34,197,94,0.3)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
      </div>
      <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 18, color: 'var(--text)' }}>Message sent!</div>
      <div style={{ fontSize: 13, color: 'var(--text2)', maxWidth: 280, lineHeight: 1.65 }}>
        Thanks for reaching out. I'll get back to you within a few hours.
      </div>
    </div>
  );
}

function ContactIcon({ id, color }) {
  const p = { width: 15, height: 15, viewBox: '0 0 24 24', fill: 'none', stroke: color, strokeWidth: 2 };
  if (id === 'mail')     return <svg {...p}><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>;
  if (id === 'telegram') return <svg {...p}><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>;
  if (id === 'github')   return <svg {...p}><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22"/></svg>;
  if (id === 'linkedin') return <svg {...p}><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>;
  return null;
}
function SendIcon() {
  return <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>;
}

const labelStyle = {
  display: 'block', fontSize: 11.5, color: 'var(--text3)',
  fontFamily: 'var(--font-mono)', marginBottom: 6,
  textTransform: 'uppercase', letterSpacing: '0.5px',
};

const inputStyle = {
  width: '100%', padding: '9px 12px', borderRadius: 8,
  background: 'var(--bg4)', border: '1px solid var(--border2)',
  color: 'var(--text)', fontSize: 13, fontFamily: 'var(--font-body)',
  outline: 'none', transition: 'border-color 0.15s',
};
