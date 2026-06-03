export const formatNumber = (n, opts = {}) =>
  new Intl.NumberFormat('en-US', opts).format(n)

export const formatCurrency = (n, currency = 'USD') =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(n)

export const formatDate = (d, opts = { dateStyle: 'medium' }) =>
  new Intl.DateTimeFormat('en-US', opts).format(new Date(d))

export const truncate = (str, len = 40) =>
  str.length > len ? str.slice(0, len) + '…' : str

export const debounce = (fn, ms = 300) => {
  let timer
  return (...args) => { clearTimeout(timer); timer = setTimeout(() => fn(...args), ms) }
}

export const copyToClipboard = async (text) => {
  try { await navigator.clipboard.writeText(text); return true }
  catch { return false }
}

export const getInitials = (name = '') =>
  name.split(' ').slice(0, 2).map(w => w[0]).join('').toUpperCase()

export const randomId = () => Math.random().toString(36).slice(2, 9)

export const sleep = (ms) => new Promise(r => setTimeout(r, ms))

export const AVATAR_COLORS = [
  'bg-red-500','bg-orange-500','bg-amber-500','bg-yellow-500',
  'bg-lime-500','bg-green-500','bg-emerald-500','bg-teal-500',
  'bg-cyan-500','bg-sky-500','bg-blue-500','bg-indigo-500',
  'bg-violet-500','bg-purple-500','bg-fuchsia-500','bg-pink-500',
]

export const getAvatarColor = (name = '') => {
  let hash = 0
  for (const c of name) hash = c.charCodeAt(0) + ((hash << 5) - hash)
  return AVATAR_COLORS[Math.abs(hash) % AVATAR_COLORS.length]
}
