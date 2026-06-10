import React, { createContext, useContext, useReducer, useEffect } from 'react'

const AppContext = createContext(null)

const STORAGE_KEY = 'ecomgestion_v1'

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) return JSON.parse(raw)
  } catch {}
  return null
}

function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {}
}

const initialState = {
  ventes: [],       // { id, date, produit, qte, prixVente, prixAchat, note }
  produits: [],     // { id, nom, prixAchat, prixVente, stock }
  depenses: [],     // { id, date, label, montant, categorie }
}

function reducer(state, action) {
  switch (action.type) {
    // VENTES
    case 'ADD_VENTE':
      return { ...state, ventes: [action.payload, ...state.ventes] }
    case 'DELETE_VENTE':
      return { ...state, ventes: state.ventes.filter(v => v.id !== action.payload) }
    case 'UPDATE_VENTE':
      return { ...state, ventes: state.ventes.map(v => v.id === action.payload.id ? action.payload : v) }

    // PRODUITS
    case 'ADD_PRODUIT':
      return { ...state, produits: [action.payload, ...state.produits] }
    case 'DELETE_PRODUIT':
      return { ...state, produits: state.produits.filter(p => p.id !== action.payload) }
    case 'UPDATE_PRODUIT':
      return { ...state, produits: state.produits.map(p => p.id === action.payload.id ? action.payload : p) }

    // DEPENSES
    case 'ADD_DEPENSE':
      return { ...state, depenses: [action.payload, ...state.depenses] }
    case 'DELETE_DEPENSE':
      return { ...state, depenses: state.depenses.filter(d => d.id !== action.payload) }
    case 'UPDATE_DEPENSE':
      return { ...state, depenses: state.depenses.map(d => d.id === action.payload.id ? action.payload : d) }

    default:
      return state
  }
}

export function AppProvider({ children }) {
  const saved = loadState()
  const [state, dispatch] = useReducer(reducer, saved || initialState)

  useEffect(() => { saveState(state) }, [state])

  // ─── Computed metrics ───────────────────────────────────────────

  function getMetrics(ventes, depenses) {
    const ca = ventes.reduce((s, v) => s + (v.prixVente * v.qte), 0)
    const coutAchat = ventes.reduce((s, v) => s + (v.prixAchat * v.qte), 0)
    const totalDepenses = depenses.reduce((s, d) => s + d.montant, 0)
    const beneficeBrut = ca - coutAchat
    const beneficeNet = beneficeBrut - totalDepenses
    const marge = ca > 0 ? (beneficeNet / ca) * 100 : 0
    return { ca, coutAchat, totalDepenses, beneficeBrut, beneficeNet, marge }
  }

  function filterByPeriod(items, period, dateField = 'date') {
    const now = new Date()
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())

    return items.filter(item => {
      const d = new Date(item[dateField])
      if (period === 'jour') {
        return d >= today
      } else if (period === 'semaine') {
        const start = new Date(today)
        start.setDate(today.getDate() - today.getDay())
        return d >= start
      } else if (period === 'mois') {
        return d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth()
      }
      return true // 'tout'
    })
  }

  return (
    <AppContext.Provider value={{ state, dispatch, getMetrics, filterByPeriod }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  return useContext(AppContext)
}
