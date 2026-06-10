import React, { useState } from 'react'
import { Plus, Trash2, Pencil, Package, Search } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { fmt, uid } from '../utils/format'
import { Sheet, Confirm, EmptyState, Toast } from '../components/UI'
import { useToast } from '../hooks/useToast'

const EMPTY_FORM = { nom: '', prixAchat: '', prixVente: '', stock: '' }

export default function Produits() {
  const { state, dispatch } = useApp()
  const { toast, showToast } = useToast()
  const [sheet, setSheet] = useState(false)
  const [form, setForm] = useState(EMPTY_FORM)
  const [editId, setEditId] = useState(null)
  const [confirmId, setConfirmId] = useState(null)
  const [search, setSearch] = useState('')

  const produits = search ? state.produits.filter(p => p.nom.toLowerCase().includes(search.toLowerCase())) : state.produits

  function openAdd() {
    setForm(EMPTY_FORM)
    setEditId(null)
    setSheet(true)
  }

  function openEdit(p) {
    setForm({ nom: p.nom, prixAchat: String(p.prixAchat), prixVente: String(p.prixVente), stock: String(p.stock ?? '') })
    setEditId(p.id)
    setSheet(true)
  }

  function handleSave() {
    const { nom, prixAchat, prixVente, stock } = form
    if (!nom.trim()) return showToast('Nom requis', 'error')
    if (!prixAchat || isNaN(+prixAchat)) return showToast("Prix d'achat invalide", 'error')
    if (!prixVente || isNaN(+prixVente)) return showToast('Prix de vente invalide', 'error')

    const entry = {
      id: editId || uid(),
      nom: nom.trim(),
      prixAchat: +prixAchat,
      prixVente: +prixVente,
      stock: stock !== '' && !isNaN(+stock) ? +stock : null
    }

    if (editId) {
      dispatch({ type: 'UPDATE_PRODUIT', payload: entry })
      showToast('Produit mis à jour ✓')
    } else {
      dispatch({ type: 'ADD_PRODUIT', payload: entry })
      showToast('Produit ajouté ✓')
    }
    setSheet(false)
  }

  function handleDelete() {
    dispatch({ type: 'DELETE_PRODUIT', payload: confirmId })
    setConfirmId(null)
    showToast('Produit supprimé')
  }

  const benefUnit = form.prixVente && form.prixAchat ? +form.prixVente - +form.prixAchat : null
  const margeUnit = form.prixVente && form.prixAchat && +form.prixVente > 0 ? ((+form.prixVente - +form.prixAchat) / +form.prixVente * 100) : null

  return (
    <>
      <Toast toast={toast} />

      <div className="page-content">
        <div className="search-wrap">
          <Search />
          <input className="search-input" placeholder="Rechercher un produit…" value={search} onChange={e => setSearch(e.target.value)} />
        </div>

        <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 12 }}>
          {state.produits.length} produit{state.produits.length > 1 ? 's' : ''} au catalogue
        </div>

        {produits.length === 0 ? (
          <EmptyState icon={Package} text={search ? 'Aucun résultat.' : 'Aucun produit dans le catalogue.\nAppuyez sur + pour en ajouter un.'} />
        ) : (
          <div className="card">
            {produits.map(p => {
              const benef = p.prixVente - p.prixAchat
              const marge = p.prixVente > 0 ? (benef / p.prixVente * 100) : 0
              return (
                <div key={p.id} className="list-item">
                  <div className="list-item-main">
                    <div className="list-item-name">{p.nom}</div>
                    <div className="list-item-sub">
                      Achat : {fmt(p.prixAchat)} · Vente : {fmt(p.prixVente)}
                    </div>
                    <div style={{ marginTop: 4, display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                      <span className={`badge ${benef >= 0 ? 'badge-green' : 'badge-red'}`}>
                        Bén. : {fmt(benef)}
                      </span>
                      <span className={`badge ${marge >= 30 ? 'badge-green' : marge >= 10 ? 'badge-orange' : 'badge-red'}`}>
                        {Math.round(marge * 10) / 10}%
                      </span>
                      {p.stock !== null && p.stock !== undefined && (
                        <span className={`badge ${p.stock > 5 ? 'badge-accent' : p.stock > 0 ? 'badge-orange' : 'badge-red'}`}>
                          Stock : {p.stock}
                        </span>
                      )}
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: 6, marginLeft: 8 }}>
                    <button className="btn-icon" onClick={() => openEdit(p)}><Pencil size={14} /></button>
                    <button className="btn-icon danger" onClick={() => setConfirmId(p.id)}><Trash2 size={14} /></button>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>

      <button className="fab" onClick={openAdd}><Plus size={24} /></button>

      <Sheet open={sheet} onClose={() => setSheet(false)} title={editId ? 'Modifier le produit' : 'Nouveau produit'}>
        <div className="form-group">
          <label className="form-label">Nom du produit *</label>
          <input
            className="form-input"
            placeholder="Ex : T-shirt blanc M"
            value={form.nom}
            onChange={e => setForm(p => ({ ...p, nom: e.target.value }))}
            autoFocus
          />
        </div>

        <div className="form-row">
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
        </div>

        <div className="form-group">
          <label className="form-label">Stock actuel (optionnel)</label>
          <input
            className="form-input"
            type="number"
            inputMode="numeric"
            placeholder="Quantité en stock"
            value={form.stock}
            onChange={e => setForm(p => ({ ...p, stock: e.target.value }))}
          />
        </div>

        {/* Calcul automatique */}
        {benefUnit !== null && (
          <div style={{ background: 'var(--bg-input)', border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)', padding: '12px 14px', marginBottom: 16 }}>
            <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 8, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
              Calcul automatique
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
              <span style={{ fontSize: 13, color: 'var(--text-secondary)' }}>Bénéfice unitaire</span>
              <span style={{ fontSize: 14, fontWeight: 700, color: benefUnit >= 0 ? 'var(--green)' : 'var(--red)' }}>{fmt(benefUnit)}</span>
            </div>
            {margeUnit !== null && (
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontSize: 13, color: 'var(--text-secondary)' }}>Marge unitaire</span>
                <span style={{ fontSize: 14, fontWeight: 700, color: margeUnit >= 30 ? 'var(--green)' : margeUnit >= 10 ? 'var(--orange)' : 'var(--red)' }}>
                  {Math.round(margeUnit * 10) / 10}%
                </span>
              </div>
            )}
          </div>
        )}

        <button className="btn btn-primary btn-full" onClick={handleSave}>
          {editId ? 'Enregistrer les modifications' : '✓ Ajouter le produit'}
        </button>
      </Sheet>

      <Confirm
        open={!!confirmId}
        title="Supprimer ce produit ?"
        msg="Le produit sera retiré du catalogue. Les ventes existantes ne sont pas affectées."
        onConfirm={handleDelete}
        onCancel={() => setConfirmId(null)}
      />
    </>
  )
}
