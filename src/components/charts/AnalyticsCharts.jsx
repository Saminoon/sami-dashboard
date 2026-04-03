import React from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, Legend,
} from 'recharts';
import { DELIVERY_DATA, STACK_TREND } from '../../data/portfolioData';

const TT = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background: 'var(--bg3)', border: '1px solid var(--border2)', borderRadius: 8, padding: '8px 12px' }}>
      <div style={{ fontSize: 10, color: 'var(--text3)', fontFamily: 'var(--font-mono)', marginBottom: 4 }}>{label}</div>
      {payload.map(p => (
        <div key={p.dataKey} style={{ fontSize: 12, color: p.color, fontFamily: 'var(--font-mono)' }}>
          {p.value}{p.dataKey !== 'projects' ? '%' : ' projects'}
        </div>
      ))}
    </div>
  );
};

export function DeliveryChart() {
  return (
    <ResponsiveContainer width="100%" height={160}>
      <BarChart data={DELIVERY_DATA} margin={{ top: 4, right: 4, left: -15, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
        <XAxis dataKey="month" tick={{ fill: 'var(--text3)', fontSize: 10, fontFamily: 'var(--font-mono)' }} axisLine={false} tickLine={false} />
        <YAxis tick={{ fill: 'var(--text3)', fontSize: 10, fontFamily: 'var(--font-mono)' }} axisLine={false} tickLine={false} allowDecimals={false} />
        <Tooltip content={<TT />} />
        <Bar dataKey="projects" fill="#6366f1" fillOpacity={0.75} radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}

export function StackTrendChart() {
  return (
    <ResponsiveContainer width="100%" height={150}>
      <LineChart data={STACK_TREND} margin={{ top: 4, right: 4, left: -10, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
        <XAxis dataKey="month" tick={{ fill: 'var(--text3)', fontSize: 10, fontFamily: 'var(--font-mono)' }} axisLine={false} tickLine={false} />
        <YAxis tick={{ fill: 'var(--text3)', fontSize: 10, fontFamily: 'var(--font-mono)' }} axisLine={false} tickLine={false} tickFormatter={v => `${v}%`} />
        <Tooltip content={<TT />} />
        <Legend wrapperStyle={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--text2)' }} />
        <Line type="monotone" dataKey="React"  stroke="#818cf8" strokeWidth={2} dot={false} />
        <Line type="monotone" dataKey="Python" stroke="#5eead4" strokeWidth={2} dot={false} />
        <Line type="monotone" dataKey="Node"   stroke="#fcd34d" strokeWidth={2} dot={false} />
      </LineChart>
    </ResponsiveContainer>
  );
}
