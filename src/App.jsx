import React, { useState } from 'react';
import { RoleProvider } from './context/RoleContext';
import Sidebar from './components/layout/Sidebar';
import Topbar from './components/layout/Topbar';
import OverviewView from './views/OverviewView';
import ProjectsView from './views/ProjectsView';
import AnalyticsView from './views/AnalyticsView';
import DemosView from './views/DemosView';
import ServicesView from './views/ServicesView';
import ContactView from './views/ContactView';

const VIEWS = {
  overview:  <OverviewView />,
  projects:  <ProjectsView />,
  analytics: <AnalyticsView />,
  demos:     <DemosView />,
  services:  <ServicesView />,
  contact:   <ContactView />,
};

function Dashboard() {
  const [activeTab, setActiveTab] = useState('overview');

  const handleTabChange = (tab) => {
    if (VIEWS[tab]) setActiveTab(tab);
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <Sidebar activeTab={activeTab} onTabChange={handleTabChange} />

      {/* Main area — offset by sidebar width */}
      <div style={{ marginLeft: 220, flex: 1, display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <Topbar activeTab={activeTab} />
        <main style={{ flex: 1, padding: '24px 28px', background: 'var(--bg)' }}>
          {VIEWS[activeTab] ?? <OverviewView />}
        </main>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <RoleProvider>
      <Dashboard />
    </RoleProvider>
  );
}
