import React, { useState } from 'react'
import { TrendingUp, ShoppingCart, Package, Receipt, Wallet, ArrowUpRight, ArrowDownRight } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { fmt, pct, fmtDate } from '../utils/format'
import { PeriodTabs, KpiCard, EmptyState } from '../components/UI'

export default function Dashboard() {
  const { state, getMetrics, filterByPeriod } = useApp()
  const [period, setPeriod] = useState('mois')

  const ventes = filterByPeriod(state.ventes, period)
  const depenses = filterByPeriod(state.depenses, period)
  const m = getMetrics(ventes, depenses)

  const recentVentes = [...state.ventes].slice(0, 5)

  const barPct = Math.min(Math.max(m.marge, 0), 100)
  const barClass = m.marge >= 30 ? '' : m.marge >= 10 ? 'mid' : 'low'

  return (
    <div className="page-content">
      <PeriodTabs value={period} onChange={setPeriod} />

      <div className="kpi-grid">
        <KpiCard label="Chiffre d'affaires" value={fmt(m.ca)} color="accent" />
        <KpiCard label="Bénéfice net" value={fmt(m.beneficeNet)} color={m.beneficeNet >= 0 ? 'green' : 'red'} />
        <KpiCard label="Coût d'achat" value={fmt(m.coutAchat)} />
        <KpiCard label="Dépenses" value={fmt(m.totalDepenses)} color="orange" />
      </div>

      {/* Marge */}
      <div className="card" style={{ marginBottom: 12 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
          <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)' }}>Marge bénéficiaire</span>
          <span style={{ fontSize: 20, fontWeight: 700, color: m.marge >= 30 ? 'var(--green)' : m.marge >= 10 ? 'var(--orange)' : 'var(--red)' }}>
            {pct(m.marge)}
          </span>
        </div>
        <div className="profit-bar-bg">
          <div className={`profit-bar-fill ${barClass}`} style={{ width: barPct + '%' }} />
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 6 }}>
          <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>Bén. brut : {fmt(m.beneficeBrut)}</span>
          <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>{ventes.length} vente{ventes.length > 1 ? 's' : ''}</span>
        </div>
      </div>

      {/* Récapitulatif détaillé */}
      <div className="card" style={{ marginBottom: 12 }}>
        <div className="section-title">Récapitulatif</div>
        <RecapRow icon={<TrendingUp size={14} />} label="CA Total" value={fmt(m.ca)} color="accent" />
        <RecapRow icon={<ShoppingCart size={14} />} label="Coût d'achat total" value={fmt(m.coutAchat)} />
        <RecapRow icon={<Receipt size={14} />} label="Dépenses totales" value={fmt(m.totalDepenses)} color="orange" />
        <div className="divider" style={{ margin: '8px 0' }} />
        <RecapRow icon={<Wallet size={14} />} label="Bénéfice brut" value={fmt(m.beneficeBrut)} color={m.beneficeBrut >= 0 ? 'green' : 'red'} bold />
        <RecapRow icon={<ArrowUpRight size={14} />} label="Bénéfice net" value={fmt(m.beneficeNet)} color={m.beneficeNet >= 0 ? 'green' : 'red'} bold />
      </div>

      {/* Dernières ventes */}
      <div className="section-title">Dernières ventes</div>
      {recentVentes.length === 0 ? (
        <EmptyState icon={ShoppingCart} text={"Aucune vente enregistrée.\nAjoutez votre première vente."} />
      ) : (
        <div className="card">
          {recentVentes.map(v => (
            <div key={v.id} className="list-item">
              <div className="list-item-main">
                <div className="list-item-name">{v.produit}</div>
                <div className="list-item-sub">{fmtDate(v.date)} · {v.qte} unité{v.qte > 1 ? 's' : ''}</div>
              </div>
              <div className="list-item-right">
                <div className="list-item-amount" style={{ color: 'var(--green)' }}>+{fmt(v.prixVente * v.qte)}</div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Marge : {fmt((v.prixVente - v.prixAchat) * v.qte)}</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

function RecapRow({ icon, label, value, color, bold }) {
  const c = color === 'accent' ? 'var(--accent)' : color === 'green' ? 'var(--green)' : color === 'red' ? 'var(--red)' : color === 'orange' ? 'var(--orange)' : 'var(--text-primary)'
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 0', borderBottom: '1px solid var(--border)' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--text-secondary)', fontSize: 13 }}>
        {icon} {label}
      </div>
      <span style={{ fontSize: 14, fontWeight: bold ? 700 : 600, color: c }}>{value}</span>
    </div>
  )
}
