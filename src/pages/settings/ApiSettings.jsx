import { useState } from 'react'
import { Plus, Copy, Eye, EyeOff, Trash2, RefreshCw, Key, Check, AlertTriangle } from 'lucide-react'
import Card, { CardHeader } from '../../components/ui/Card'
import Button from '../../components/ui/Button'
import Badge from '../../components/ui/Badge'
import Modal, { ConfirmModal } from '../../components/ui/Modal'
import Input from '../../components/ui/Input'
import Alert from '../../components/ui/Alert'
import { useToast } from '../../context/ToastContext'
import { copyToClipboard } from '../../utils/helpers'

const INITIAL_KEYS = [
  { id: 1, name: 'Production API Key', key: import.meta.env.VITE_API_KEY_PRODUCTION, created: 'Jan 15, 2025', lastUsed: '2 min ago', permissions: ['read','write'], active: true },
  { id: 2, name: 'Development Key', key: import.meta.env.VITE_API_KEY_DEVELOPMENT, created: 'Mar 8, 2025', lastUsed: '3 days ago', permissions: ['read'], active: true },
  { id: 3, name: 'Webhook Secret', key: import.meta.env.VITE_API_KEY_WEBHOOK, created: 'May 22, 2025', lastUsed: 'Never', permissions: ['webhook'], active: false },
]

export default function ApiSettings() {
  const toast = useToast()
  const [keys, setKeys] = useState(INITIAL_KEYS)
  const [revealed, setRevealed] = useState([])
  const [newKeyModal, setNewKeyModal] = useState(false)
  const [deleteConfirm, setDeleteConfirm] = useState(null)
  const [newKeyName, setNewKeyName] = useState('')
  const [created, setCreated] = useState(null)
  const [copied, setCopied] = useState(null)

  const handleCopy = async (key, id) => {
    await copyToClipboard(key)
    setCopied(id)
    setTimeout(() => setCopied(null), 2000)
    toast.success('API key copied to clipboard!')
  }

  const handleCreate = () => {
    if (!newKeyName.trim()) return
    const newKey = `sk_live_${Math.random().toString(36).slice(2, 22)}`
    const k = { id: Date.now(), name: newKeyName, key: newKey, created: 'Just now', lastUsed: 'Never', permissions: ['read'], active: true }
    setKeys(prev => [...prev, k])
    setCreated(newKey)
    setNewKeyName('')
  }

  const handleDelete = () => {
    setKeys(prev => prev.filter(k => k.id !== deleteConfirm))
    setDeleteConfirm(null)
    toast.error('API key deleted')
  }

  const maskKey = (key) => `${key.slice(0, 12)}${'•'.repeat(20)}${key.slice(-4)}`

  return (
    <div className="space-y-5 animate-fade-in">
      <Alert variant="warning" title="Keep your API keys secure">
        Never share your API keys publicly or commit them to version control. Rotate keys immediately if compromised.
      </Alert>

      <Card>
        <div className="flex items-center justify-between mb-5">
          <CardHeader title="API Keys" description={`${keys.length} active keys`} />
          <Button size="sm" leftIcon={Plus} onClick={() => setNewKeyModal(true)}>Create new key</Button>
        </div>

        <div className="space-y-3">
          {keys.map(apiKey => (
            <div key={apiKey.id} className={`p-4 rounded-xl border transition-colors ${apiKey.active ? 'border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800' : 'border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-gray-900 opacity-60'}`}>
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${apiKey.active ? 'bg-primary-100 dark:bg-primary-900/40' : 'bg-gray-100 dark:bg-gray-700'}`}>
                    <Key size={15} className={apiKey.active ? 'text-primary-600 dark:text-primary-400' : 'text-gray-400'} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="font-medium text-sm text-gray-800 dark:text-gray-200">{apiKey.name}</p>
                      {!apiKey.active && <Badge variant="default" size="sm">Inactive</Badge>}
                    </div>
                    <div className="flex items-center gap-2 mt-1">
                      <code className="text-xs font-mono text-gray-500 dark:text-gray-400">
                        {revealed.includes(apiKey.id) ? apiKey.key : maskKey(apiKey.key)}
                      </code>
                      <button onClick={() => setRevealed(r => r.includes(apiKey.id) ? r.filter(x => x !== apiKey.id) : [...r, apiKey.id])}
                        className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors">
                        {revealed.includes(apiKey.id) ? <EyeOff size={13} /> : <Eye size={13} />}
                      </button>
                    </div>
                    <div className="flex items-center gap-3 mt-1.5">
                      <span className="text-xs text-gray-400">Created {apiKey.created}</span>
                      <span className="text-xs text-gray-400">Last used: {apiKey.lastUsed}</span>
                      <div className="flex gap-1">
                        {apiKey.permissions.map(p => <Badge key={p} variant="primary" size="sm">{p}</Badge>)}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <button onClick={() => handleCopy(apiKey.key, apiKey.id)}
                    className={`p-1.5 rounded-lg transition-colors ${copied === apiKey.id ? 'text-green-600 bg-green-50 dark:bg-green-950/30' : 'text-gray-400 hover:text-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700'}`}>
                    {copied === apiKey.id ? <Check size={14} /> : <Copy size={14} />}
                  </button>
                  <button className="p-1.5 rounded-lg text-gray-400 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-950/30 transition-colors">
                    <RefreshCw size={14} />
                  </button>
                  <button onClick={() => setDeleteConfirm(apiKey.id)}
                    className="p-1.5 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors">
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      <Modal open={newKeyModal} onClose={() => { setNewKeyModal(false); setCreated(null) }}
        title={created ? 'API Key Created' : 'Create New API Key'}
        footer={created ? (
          <Button onClick={() => { setNewKeyModal(false); setCreated(null) }}>Done</Button>
        ) : (
          <><Button variant="outline" onClick={() => setNewKeyModal(false)}>Cancel</Button>
          <Button onClick={handleCreate} disabled={!newKeyName.trim()}>Create key</Button></>
        )}>
        {created ? (
          <div className="space-y-4">
            <Alert variant="warning" title="Save this key now">
              This key will only be shown once. Copy it and store it securely.
            </Alert>
            <div className="flex items-center gap-2 p-3 bg-gray-100 dark:bg-gray-900 rounded-xl">
              <code className="flex-1 text-xs font-mono text-gray-800 dark:text-gray-200 break-all">{created}</code>
              <button onClick={() => handleCopy(created, 'new')}
                className="shrink-0 p-1.5 rounded-lg text-gray-500 hover:text-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
                {copied === 'new' ? <Check size={14} className="text-green-600" /> : <Copy size={14} />}
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <Input label="Key name" required placeholder="e.g. Production App Key"
              value={newKeyName} onChange={e => setNewKeyName(e.target.value)} />
            <p className="text-xs text-gray-500 dark:text-gray-400">Give this key a descriptive name to remember where it's used.</p>
          </div>
        )}
      </Modal>

      <ConfirmModal open={!!deleteConfirm} onClose={() => setDeleteConfirm(null)} onConfirm={handleDelete}
        type="danger" title="Delete API key?" message="Any application using this key will lose access immediately." confirmText="Delete key" />
    </div>
  )
}
