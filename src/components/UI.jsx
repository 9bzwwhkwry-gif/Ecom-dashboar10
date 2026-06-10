import React from 'react'
import { X } from 'lucide-react'

export function Toast({ toast }) {
  if (!toast) return null
  return (
    <div className={`toast ${toast.type}`}>
      {toast.msg}
    </div>
  )
}

export function Sheet({ open, onClose, title, children }) {
  if (!open) return null
  return (
    <div className="sheet-overlay" onClick={e => { if (e.target === e.currentTarget) onClose() }}>
      <div className="sheet fade-up">
        <div className="sheet-handle" />
        <div className="sheet-title">
          <span>{title}</span>
          <button className="btn-icon" onClick={onClose}>
            <X size={16} />
          </button>
        </div>
        {children}
      </div>
    </div>
  )
}

export function Confirm({ open, title, msg, onConfirm, onCancel }) {
  if (!open) return null
  return (
    <div className="confirm-overlay">
      <div className="confirm-box fade-up">
        <div className="confirm-title">{title}</div>
        <div className="confirm-msg">{msg}</div>
        <div className="confirm-actions">
          <button className="btn btn-secondary" style={{ flex: 1 }} onClick={onCancel}>Annuler</button>
          <button className="btn btn-danger" style={{ flex: 1 }} onClick={onConfirm}>Supprimer</button>
        </div>
      </div>
    </div>
  )
}

export function EmptyState({ icon: Icon, text }) {
  return (
    <div className="empty-state">
      <div className="empty-state-icon">
        <Icon size={48} strokeWidth={1.2} />
      </div>
      <div className="empty-state-text">{text}</div>
    </div>
  )
}

export function PeriodTabs({ value, onChange }) {
  const tabs = [
    { key: 'jour', label: 'Auj.' },
    { key: 'semaine', label: 'Semaine' },
    { key: 'mois', label: 'Mois' },
    { key: 'tout', label: 'Tout' },
  ]
  return (
    <div className="period-tabs">
      {tabs.map(t => (
        <button key={t.key} className={`period-tab ${value === t.key ? 'active' : ''}`} onClick={() => onChange(t.key)}>
          {t.label}
        </button>
      ))}
    </div>
  )
}

export function KpiCard({ label, value, sub, color }) {
  return (
    <div className="kpi-card">
      <div className="kpi-label">{label}</div>
      <div className={`kpi-value ${color || ''}`}>{value}</div>
      {sub && <div className="kpi-sub">{sub}</div>}
    </div>
  )
}
