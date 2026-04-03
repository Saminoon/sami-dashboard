import React from 'react';
import { Card, CardHeader } from '../components/ui';
import { DeliveryChart, StackTrendChart } from '../components/charts/AnalyticsCharts';

const SATISFACTION = [
  { label: 'Code Quality',    score: 95 },
  { label: 'Delivery Speed',  score: 88 },
  { label: 'Communication',   score: 92 },
  { label: 'Value for Money', score: 90 },
  { label: 'Reliability',     score: 97 },
];

export default function AnalyticsView() {
  return (
    <div>
      <div className="fade-up" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 14 }}>
        <Card>
          <CardHeader title="Monthly Deliveries" subtitle="Projects shipped per month" />
          <DeliveryChart />
        </Card>
        <Card>
          <CardHeader title="Client Satisfaction" subtitle="Post-project survey scores" />
          <SatisfactionBars />
        </Card>
      </div>
      <div className="fade-up-2">
        <Card>
          <CardHeader title="Tech Stack Usage Over Time" subtitle="Relative frequency across all projects" />
          <StackTrendChart />
        </Card>
      </div>
    </div>
  );
}

function SatisfactionBars() {
  return (
    <div style={{ paddingTop: 4 }}>
      {SATISFACTION.map(s => (
        <div key={s.label} style={{ marginBottom: 14 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
            <span style={{ fontSize: 12.5, color: 'var(--text2)' }}>{s.label}</span>
            <span style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--green)' }}>{s.score}%</span>
          </div>
          <div style={{ height: 5, background: 'var(--bg4)', borderRadius: 3, overflow: 'hidden' }}>
            <div style={{
              height: '100%', borderRadius: 3,
              background: `linear-gradient(90deg, #22c55e, #14b8a6)`,
              width: `${s.score}%`,
              transition: 'width 1.2s cubic-bezier(0.4,0,0.2,1)',
            }} />
          </div>
        </div>
      ))}
    </div>
  );
}
