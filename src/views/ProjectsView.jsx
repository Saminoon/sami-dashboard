import React from 'react';
import { Card, CardHeader, SectionHeading, StatusPill, Badge } from '../components/ui';
import ProjectCard from '../components/projects/ProjectCard';
import { FEATURED_PROJECTS, ALL_PROJECTS } from '../data/portfolioData';

export default function ProjectsView() {
  return (
    <div>
      {/* Featured */}
      <SectionHeading title="Featured Systems" sub="2 flagship builds" />
      <div className="fade-up" style={{
        display: 'grid', gridTemplateColumns: '1fr 1fr',
        gap: 18, marginBottom: 28,
      }}>
        {FEATURED_PROJECTS.map(p => <ProjectCard key={p.id} project={p} />)}
      </div>

      {/* All projects table */}
      <div className="fade-up-2">
        <Card>
          <CardHeader title="All Projects" subtitle="Architecture · status · stack" />
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr>
                  {['Project', 'Type', 'Stack', 'Status', 'Year'].map(h => (
                    <th key={h} style={{
                      fontSize: 10.5, textTransform: 'uppercase', letterSpacing: '1px',
                      color: 'var(--text3)', fontFamily: 'var(--font-mono)', fontWeight: 500,
                      padding: '8px 12px', textAlign: 'left',
                      borderBottom: '1px solid var(--border)',
                    }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {ALL_PROJECTS.map((p, i) => (
                  <ProjectRow key={i} project={p} />
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  );
}

function ProjectRow({ project }) {
  const [hover, setHover] = React.useState(false);
  return (
    <tr
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{ background: hover ? 'var(--bg4)' : 'transparent', transition: 'background 0.1s' }}
    >
      <td style={{ padding: '11px 12px', fontSize: 13, color: 'var(--text)', fontWeight: 500, borderBottom: '1px solid var(--border)' }}>{project.title}</td>
      <td style={{ padding: '11px 12px', fontSize: 12.5, color: 'var(--text2)', borderBottom: '1px solid var(--border)' }}>{project.type}</td>
      <td style={{ padding: '11px 12px', fontSize: 11.5, color: 'var(--text3)', fontFamily: 'var(--font-mono)', borderBottom: '1px solid var(--border)' }}>{project.stack}</td>
      <td style={{ padding: '11px 12px', borderBottom: '1px solid var(--border)' }}><StatusPill status={project.status} /></td>
      <td style={{ padding: '11px 12px', fontSize: 12, color: 'var(--text3)', fontFamily: 'var(--font-mono)', borderBottom: '1px solid var(--border)' }}>{project.year}</td>
    </tr>
  );
}
