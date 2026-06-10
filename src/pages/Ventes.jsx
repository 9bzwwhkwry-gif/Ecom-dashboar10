import React, { useState } from 'react'
import { Plus, Trash2, Pencil, ShoppingCart, Search } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { fmt, fmtDate, todayISO, uid } from '../utils/format'
import { Sheet, Confirm, EmptyState, PeriodTabs, Toast } from '../components/UI'
import { useToast } from '../hooks/useToast'

const EMPTY_FORM = { produit: '', qte: '1', prixVente: '', prixAchat: '', date: todayISO(), note: '' }

export default function Ventes() {
  const { state, dispatch, filterByPeriod } = useApp()
  const { toast, showToast } = useToast()
  const [period, setPeriod] = useState('mois')
  const [sheet, setSheet] = useState(false)
  const [form, setForm] = useState(EMPTY_FORM)
  const [editId, setEditId] = useState(null)
  const [confirmId, setConfirmId] = useState(null)
  const [search, setSearch] = useState('')

  const ventes = filterByPeriod(state.ventes, period)
  const filtered = search ? ventes.filter(v => v.produit.toLowerCase().includes(search.toLowerCase())) : ventes

  function openAdd() {
    setForm({ ...EMPTY_FORM, date: todayISO() })
    setEditId(null)
    setSheet(true)
  }

  function openEdit(v) {
    setForm({ produit: v.produit, qte: String(v.qte), prixVente: String(v.prixVente), prixAchat: String(v.prixAchat), date: v.date, note: v.note || '' })
    setEditId(v.id)
    setSheet(true)
  }

  function handleSave() {
    const { produit, qte, prixVente, prixAchat, date } = form
    if (!produit.trim()) return showToast('Nom du produit requis', 'error')
    if (!prixVente || isNaN(+prixVente)) return showToast('Prix de vente invalide', 'error')
    if (!prixAchat || isNaN(+prixAchat)) return showToast("Prix d'achat invalide", 'error')
    if (!qte || isNaN(+qte) || +qte < 1) return showToast('Quantité invalide', 'error')

    const entry = {
      id: editId || uid(),
      produit: produit.trim(),
      qte: +qte,
      prixVente: +prixVente,
      prixAchat: +prixAchat,
      date,
      note: form.note.trim()
    }

    if (editId) {
      dispatch({ type: 'UPDATE_VENTE', payload: entry })
      showToast('Vente mise à jour ✓')
    } else {
      dispatch({ type: 'ADD_VENTE', payload: entry })
      showToast('Vente enregistrée ✓')
    }
    setSheet(false)
  }

  function handleDelete() {
    dispatch({ type: 'DELETE_VENTE', payload: confirmId })
    setConfirmId(null)
    showToast('Vente supprimée')
  }

  const f = form
  const marge = (f.prixVente && f.prixAchat) ? ((+f.prixVente - +f.prixAchat) * (+f.qte || 1)) : null

  return (
    <>
      <Toast toast={toast} />

      <div className="page-content">
        <PeriodTabs value={period} onChange={setPeriod} />

        {/* Résumé rapide */}
        {filtered.length > 0 && (
          <div className="card" style={{ marginBottom: 12, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{filtered.length} vente{filtered.length > 1 ? 's' : ''}</div>
              <div style={{ fontSize: 20, fontWeight: 700, color: 'var(--accent)', marginTop: 2 }}>
                {fmt(filtered.reduce((s, v) => s + v.prixVente * v.qte, 0))}
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Bénéfice</div>
              <div style={{ fontSize: 20, fontWeight: 700, color: 'var(--green)', marginTop: 2 }}>
                {fmt(filtered.reduce((s, v) => s + (v.prixVente - v.prixAchat) * v.qte, 0))}
              </div>
            </div>
          </div>
        )}

        {/* Recherche */}
        <div className="search-wrap">
          <Search />
          <input className="search-input" placeholder="Rechercher un produit…" value={search} onChange={e => setSearch(e.target.value)} />
        </div>

        {filtered.length === 0 ? (
          <EmptyState icon={ShoppingCart} text={search ? 'Aucun résultat.' : 'Aucune vente sur cette période.\nAppuyez sur + pour en ajouter une.'} />
        ) : (
          <div className="card">
            {filtered.map(v => (
              <div key={v.id} className="list-item">
                <div className="list-item-main">
                  <div className="list-item-name">{v.produit}</div>
                  <div className="list-item-sub">
                    {fmtDate(v.date)} · {v.qte} unité{v.qte > 1 ? 's' : ''} · Achat : {fmt(v.prixAchat)}
                  </div>
                  {v.note && <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>📝 {v.note}</div>}
                </div>
                <div className="list-item-right" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <div style={{ marginRight: 4 }}>
                    <div className="list-item-amount" style={{ color: 'var(--green)' }}>{fmt(v.prixVente * v.qte)}</div>
                    <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Marge : {fmt((v.prixVente - v.prixAchat) * v.qte)}</div>
                  </div>
                  <button className="btn-icon" onClick={() => openEdit(v)}><Pencil size={14} /></button>
                  <button className="btn-icon danger" onClick={() => setConfirmId(v.id)}><Trash2 size={14} /></button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* FAB */}
      <button className="fab" onClick={openAdd}><Plus size={24} /></button>

      {/* Sheet ajout/édition */}
      <Sheet open={sheet} onClose={() => setSheet(false)} title={editId ? 'Modifier la vente' : 'Nouvelle vente'}>
        <div className="form-group">
          <label className="form-label">Produit *</label>
          <input
            className="form-input"
            placeholder="Nom du produit"
            value={form.produit}
            onChange={e => setForm(p => ({ ...p, produit: e.target.value }))}
            autoFocus
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label className="form-label">Prix de vente (FCFA) *</label>
            <input
              className="form-input"
              type="number"
              inputMode="numeric"
              placeholder="0"
              value={form.prixVente}
              onChange={e => setForm(p => ({ ...p, prixVente: e.target.value }))}
            />
          </div>
          <div className="form-group">
            <label className="form-label">Prix d'achat (FCFA) *</label>
            <input
              className="form-input"
              type="number"
              inputMode="numeric"
              placeholder="0"
              value={form.prixAchat}
              onChange={e => setForm(p => ({ ...p, prixAchat: e.target.value }))}
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label className="form-label">Quantité *</label>
            <input
              className="form-input"
              type="number"
              inputMode="numeric"
              placeholder="1"
              value={form.qte}
              onChange={e => setForm(p => ({ ...p, qte: e.target.value }))}
            />
          </div>
          <div className="form-group">
            <label className="form-label">Date</label>
            <input
              className="form-input"
              type="date"
              value={form.date}
              onChange={e => setForm(p => ({ ...p, date: e.target.value }))}
            />
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Note (optionnel)</label>
          <input
            className="form-input"
            placeholder="Client, référence…"
            value={form.note}
            onChange={e => setForm(p => ({ ...p, note: e.target.value }))}
          />
        </div>

        {/* Preview calcul */}
        {marge !== null && (
          <div style={{ background: 'var(--bg-input)', border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)', padding: '12px 14px', marginBottom: 16 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
              <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>Bénéfice unitaire</span>
              <span style={{ fontSize: 14, fontWeight: 700, color: (+form.prixVente - +form.prixAchat) >= 0 ? 'var(--green)' : 'var(--red)' }}>
                {fmt(+form.prixVente - +form.prixAchat)}
              </span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>Total ({form.qte || 1} unité{+form.qte > 1 ? 's' : ''})</span>
              <span style={{ fontSize: 14, fontWeight: 700, color: marge >= 0 ? 'var(--green)' : 'var(--red)' }}>
                {fmt(marge)}
              </span>
            </div>
          </div>
        )}

        <button className="btn btn-primary btn-full" onClick={handleSave}>
          {editId ? 'Enregistrer les modifications' : '✓ Enregistrer la vente'}
        </button>
      </Sheet>

      <Confirm
        open={!!confirmId}
        title="Supprimer cette vente ?"
        msg="Cette action est irréversible."
        onConfirm={handleDelete}
        onCancel={() => setConfirmId(null)}
      />
    </>
  )
}
