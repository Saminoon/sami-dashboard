import React from 'react';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { STACK_DATA } from '../../data/portfolioData';

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  const d = payload[0];
  return (
    <div style={{ background: 'var(--bg3)', border: '1px solid var(--border2)', borderRadius: 8, padding: '8px 12px' }}>
      <span style={{ fontSize: 12, color: d.payload.color, fontFamily: 'var(--font-mono)' }}>{d.name}: {d.value}%</span>
    </div>
  );
};

const renderLegend = ({ payload }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 6, paddingLeft: 12 }}>
    {payload.map(entry => (
      <div key={entry.value} style={{ display: 'flex', alignItems: 'center', gap: 7, fontSize: 11, color: 'var(--text2)', fontFamily: 'var(--font-mono)' }}>
        <span style={{ width: 8, height: 8, borderRadius: 2, background: entry.color, flexShrink: 0 }} />
        {entry.value}
      </div>
    ))}
  </div>
);

export default function StackChart() {
  return (
    <ResponsiveContainer width="100%" height={150}>
      <PieChart>
        <Pie
          data={STACK_DATA}
          cx="40%"
          cy="50%"
          innerRadius={42}
          outerRadius={65}
          dataKey="value"
          paddingAngle={3}
          strokeWidth={0}
        >
          {STACK_DATA.map((entry, i) => (
            <Cell key={i} fill={entry.color} />
          ))}
        </Pie>
        <Tooltip content={<CustomTooltip />} />
        <Legend
          layout="vertical"
          align="right"
          verticalAlign="middle"
          content={renderLegend}
        />
      </PieChart>
    </ResponsiveContainer>
  );
}
