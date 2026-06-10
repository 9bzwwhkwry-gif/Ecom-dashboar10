export function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7)
}

export function fmt(n) {
  if (n === undefined || n === null || isNaN(n)) return '0 FCFA'
  return new Intl.NumberFormat('fr-FR', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(n) + ' FCFA'
}

export function fmtN(n) {
  if (n === undefined || n === null || isNaN(n)) return '0'
  return new Intl.NumberFormat('fr-FR').format(n)
}

export function fmtDate(dateStr) {
  if (!dateStr) return ''
  const d = new Date(dateStr)
  return d.toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit', year: '2-digit' })
}

export function fmtDateFull(dateStr) {
  if (!dateStr) return ''
  const d = new Date(dateStr)
  return d.toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric' })
}

export function todayISO() {
  return new Date().toISOString().slice(0, 10)
}

export function pct(n) {
  return (Math.round(n * 10) / 10) + '%'
}
