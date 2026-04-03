# Sami · Role-Based Portfolio Dashboard

A premium, dark-themed developer portfolio built with React + Recharts.

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm start

# 3. Open in browser
http://localhost:3000
```

## 📁 Project Structure

```
src/
├── App.jsx                        # Root component + routing
├── index.js                       # Entry point
├── styles/
│   └── globals.css                # CSS variables, animations, reset
├── context/
│   └── RoleContext.jsx            # Role-based access (Admin / Client)
├── data/
│   └── portfolioData.js           # All mock data & project definitions
├── components/
│   ├── ui/
│   │   ├── index.jsx              # Shared primitives (Badge, Card, Avatar…)
│   │   ├── MetricCard.jsx         # KPI metric tile
│   │   └── SkillBar.jsx           # Animated skill progress bar
│   ├── layout/
│   │   ├── Sidebar.jsx            # Fixed left navigation
│   │   └── Topbar.jsx             # Header with role toggle
│   ├── charts/
│   │   ├── RevenueChart.jsx       # Area chart (Recharts)
│   │   ├── StackChart.jsx         # Donut chart (Recharts)
│   │   └── AnalyticsCharts.jsx    # Bar + Line charts (Recharts)
│   └── projects/
│       └── ProjectCard.jsx        # Hero project showcase card
└── views/
    ├── OverviewView.jsx           # Main dashboard (metrics, charts, activity)
    ├── ProjectsView.jsx           # Featured projects + full table
    └── AnalyticsView.jsx          # Deeper analytics charts
```

## 🎛️ Role-Based Access

Use the **Admin / Client** toggle in the top-bar to switch views:

| Feature                  | Admin | Client |
|--------------------------|-------|--------|
| Revenue figures          | ✅    | Hidden |
| Deploy pipeline buttons  | ✅    | Hidden |
| Env variables tool       | ✅    | Hidden |
| System stats (Docker…)   | ✅    | Hidden |
| Sensitive activity feed  | ✅    | Hidden |
| KPIs, charts, projects   | ✅    | ✅     |
| Service health / SLAs    | ✅    | ✅     |

The `RoleGate` component from `context/RoleContext.jsx` lets you protect any
piece of UI declaratively:

```jsx
import { RoleGate } from './context/RoleContext';

<RoleGate allow="admin">
  <SecretAdminPanel />
</RoleGate>
```

## 🛠️ Tech Stack

- **React 18** — UI framework
- **Recharts** — All charts (AreaChart, PieChart, BarChart, LineChart)
- **CSS Variables** — Design token system (no Tailwind needed)
- **Google Fonts** — Syne (display) + DM Sans (body) + DM Mono (code)

## ✏️ Customisation

- Edit project data in `src/data/portfolioData.js`
- Add new views by creating a component in `src/views/` and registering it in `App.jsx`
- Swap colours by editing CSS variables in `src/styles/globals.css`
- Extend role permissions in `src/context/RoleContext.jsx`
