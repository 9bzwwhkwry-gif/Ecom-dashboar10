import React, { useState } from 'react'
import { LayoutDashboard, ShoppingCart, Package, Receipt } from 'lucide-react'
import { AppProvider } from './context/AppContext'
import Dashboard from './pages/Dashboard'
import Ventes from './pages/Ventes'
import Produits from './pages/Produits'
import Depenses from './pages/Depenses'

const TABS = [
  { key: 'dashboard', label: 'Tableau de bord', Icon: LayoutDashboard, title: 'Tableau de bord', sub: 'Vue d\'ensemble' },
  { key: 'ventes', label: 'Ventes', Icon: ShoppingCart, title: 'Ventes', sub: 'Gestion des ventes' },
  { key: 'produits', label: 'Produits', Icon: Package, title: 'Produits', sub: 'Catalogue produits' },
  { key: 'depenses', label: 'Dépenses', Icon: Receipt, title: 'Dépenses', sub: 'Gestion des dépenses' },
]

function AppInner() {
  const [tab, setTab] = useState('dashboard')
  const current = TABS.find(t => t.key === tab)

  const Page = tab === 'dashboard' ? Dashboard
    : tab === 'ventes' ? Ventes
    : tab === 'produits' ? Produits
    : Depenses

  return (
    <div className="app-layout">
      {/* Top bar */}
      <header className="top-bar">
        <div>
          <div className="top-bar-title">EcomGestion</div>
          <div className="top-bar-subtitle">{current.sub}</div>
        </div>
        <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'var(--accent-soft)', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <span style={{ fontSize: 14, fontWeight: 700, color: 'var(--accent)' }}>E</span>
        </div>
      </header>

      {/* Page */}
      <main>
        <Page key={tab} />
      </main>

      {/* Bottom navigation */}
      <nav className="bottom-nav">
        {TABS.map(({ key, label, Icon }) => (
          <button
            key={key}
            className={`nav-item ${tab === key ? 'active' : ''}`}
            onClick={() => setTab(key)}
          >
            <Icon />
            <span>{label}</span>
          </button>
        ))}
      </nav>
    </div>
  )
}

export default function App() {
  return (
    <AppProvider>
      <AppInner />
    </AppProvider>
  )
}
