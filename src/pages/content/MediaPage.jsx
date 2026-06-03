import { useState, useRef } from 'react'
import {
  Upload, Search, Grid, List, Image, Film, FileText, Music,
  Archive, Download, Trash2, Copy, MoreHorizontal, X, HardDrive,
  Check, Eye, FolderOpen, File
} from 'lucide-react'
import Breadcrumb from '../../components/ui/Breadcrumb'
import Card from '../../components/ui/Card'
import Button from '../../components/ui/Button'
import { ConfirmModal } from '../../components/ui/Modal'
import { useToast } from '../../context/ToastContext'
import { formatDate, copyToClipboard } from '../../utils/helpers'
import { cn } from '../../utils/cn'

const TYPE_MAP = {
  image:    { icon: Image,    label: 'Image',    color: 'text-blue-500',   bg: 'bg-blue-50 dark:bg-blue-950/40'   },
  video:    { icon: Film,     label: 'Video',    color: 'text-violet-500', bg: 'bg-violet-50 dark:bg-violet-950/40' },
  document: { icon: FileText, label: 'Document', color: 'text-amber-500',  bg: 'bg-amber-50 dark:bg-amber-950/40' },
  audio:    { icon: Music,    label: 'Audio',    color: 'text-green-500',  bg: 'bg-green-50 dark:bg-green-950/40' },
  archive:  { icon: Archive,  label: 'Archive',  color: 'text-gray-500',   bg: 'bg-gray-100 dark:bg-gray-700'     },
}

const BG_COLORS = [
  'bg-gradient-to-br from-blue-400 to-blue-600',
  'bg-gradient-to-br from-violet-400 to-violet-600',
  'bg-gradient-to-br from-pink-400 to-pink-600',
  'bg-gradient-to-br from-amber-400 to-amber-600',
  'bg-gradient-to-br from-green-400 to-green-600',
  'bg-gradient-to-br from-indigo-400 to-indigo-600',
  'bg-gradient-to-br from-teal-400 to-teal-600',
  'bg-gradient-to-br from-red-400 to-red-600',
]

const INIT_FILES = [
  { id: 1,  name: 'hero-banner.jpg',         type: 'image',    size: 428000,  dims: '1920×1080', date: '2026-05-20', folder: 'Marketing', url: '/media/hero-banner.jpg' },
  { id: 2,  name: 'dashboard-preview.png',   type: 'image',    size: 892000,  dims: '2560×1440', date: '2026-05-22', folder: 'Screenshots', url: '/media/dashboard-preview.png' },
  { id: 3,  name: 'product-demo.mp4',        type: 'video',    size: 24500000, dims: '1920×1080', date: '2026-05-18', folder: 'Videos', url: '/media/product-demo.mp4' },
  { id: 4,  name: 'brand-guidelines.pdf',    type: 'document', size: 3200000, dims: null,         date: '2026-05-10', folder: 'Brand', url: '/media/brand-guidelines.pdf' },
  { id: 5,  name: 'avatar-placeholder.svg',  type: 'image',    size: 8200,    dims: '400×400',    date: '2026-05-12', folder: 'UI Assets', url: '/media/avatar-placeholder.svg' },
  { id: 6,  name: 'onboarding-video.mp4',    type: 'video',    size: 18900000, dims: '1280×720',  date: '2026-05-14', folder: 'Videos', url: '/media/onboarding-video.mp4' },
  { id: 7,  name: 'quarterly-report.pdf',    type: 'document', size: 1840000, dims: null,         date: '2026-05-01', folder: 'Reports', url: '/media/quarterly-report.pdf' },
  { id: 8,  name: 'logo-dark.png',           type: 'image',    size: 42000,   dims: '512×512',    date: '2026-04-20', folder: 'Brand', url: '/media/logo-dark.png' },
  { id: 9,  name: 'logo-light.png',          type: 'image',    size: 38000,   dims: '512×512',    date: '2026-04-20', folder: 'Brand', url: '/media/logo-light.png' },
  { id: 10, name: 'notification-sound.mp3',  type: 'audio',    size: 120000,  dims: null,         date: '2026-04-15', folder: 'Audio', url: '/media/notification-sound.mp3' },
  { id: 11, name: 'design-assets.zip',       type: 'archive',  size: 12400000, dims: null,        date: '2026-05-08', folder: 'Brand', url: '/media/design-assets.zip' },
  { id: 12, name: 'user-manual.pdf',         type: 'document', size: 5600000, dims: null,         date: '2026-05-05', folder: 'Docs', url: '/media/user-manual.pdf' },
  { id: 13, name: 'og-image.jpg',            type: 'image',    size: 186000,  dims: '1200×630',   date: '2026-05-16', folder: 'Marketing', url: '/media/og-image.jpg' },
  { id: 14, name: 'team-photo.jpg',          type: 'image',    size: 2100000, dims: '3000×2000',  date: '2026-04-30', folder: 'Marketing', url: '/media/team-photo.jpg' },
  { id: 15, name: 'icons-pack.zip',          type: 'archive',  size: 4300000, dims: null,         date: '2026-05-03', folder: 'UI Assets', url: '/media/icons-pack.zip' },
  { id: 16, name: 'feature-screenshot.png',  type: 'image',    size: 510000,  dims: '1440×900',   date: '2026-05-25', folder: 'Screenshots', url: '/media/feature-screenshot.png' },
]

function fmtBytes(bytes) {
  if (bytes < 1024) return bytes + ' B'
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB'
  return (bytes / (1024 * 1024)).toFixed(1) + ' MB'
}

function FileThumbnail({ file, size = 'md' }) {
  const t = TYPE_MAP[file.type]
  const Icon = t.icon
  const isImage = file.type === 'image'
  const sz = size === 'lg' ? 'w-full h-40' : size === 'sm' ? 'w-8 h-8' : 'w-full h-24'
  const bgIdx = file.id % BG_COLORS.length

  return (
    <div className={cn('rounded-lg flex items-center justify-center overflow-hidden', sz, isImage ? BG_COLORS[bgIdx] : t.bg)}>
      {isImage ? (
        <div className="text-white/80 flex flex-col items-center gap-1">
          <Image size={size === 'lg' ? 32 : 20} className="opacity-70" />
          {size !== 'sm' && <span className="text-xs opacity-70">{file.dims}</span>}
        </div>
      ) : (
        <Icon size={size === 'lg' ? 36 : size === 'sm' ? 16 : 24} className={t.color} />
      )}
    </div>
  )
}

export default function MediaPage() {
  const toast = useToast()
  const [files, setFiles] = useState(INIT_FILES)
  const [search, setSearch] = useState('')
  const [typeFilter, setTypeFilter] = useState('all')
  const [view, setView] = useState('grid')
  const [selected, setSelected] = useState(null)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [dragOver, setDragOver] = useState(false)
  const [copied, setCopied] = useState(null)
  const inputRef = useRef()

  const filtered = files.filter(f => {
    const matchSearch = f.name.toLowerCase().includes(search.toLowerCase()) || f.folder.toLowerCase().includes(search.toLowerCase())
    const matchType = typeFilter === 'all' || f.type === typeFilter
    return matchSearch && matchType
  })

  const handleDelete = () => {
    setFiles(f => f.filter(x => x.id !== deleteTarget.id))
    if (selected?.id === deleteTarget.id) setSelected(null)
    toast.error(`"${deleteTarget.name}" deleted`)
    setDeleteTarget(null)
  }

  const handleCopy = async (file) => {
    await copyToClipboard(file.url)
    setCopied(file.id)
    setTimeout(() => setCopied(null), 2000)
    toast.success('URL copied to clipboard')
  }

  const handleDrop = (e) => {
    e.preventDefault()
    setDragOver(false)
    const dropped = Array.from(e.dataTransfer.files)
    if (!dropped.length) return
    const newFiles = dropped.map((f, i) => ({
      id: Date.now() + i,
      name: f.name,
      type: f.type.startsWith('image') ? 'image' : f.type.startsWith('video') ? 'video' : f.type.startsWith('audio') ? 'audio' : 'document',
      size: f.size,
      dims: null,
      date: new Date().toISOString().slice(0, 10),
      folder: 'Uploads',
      url: `/media/${f.name}`,
    }))
    setFiles(prev => [...newFiles, ...prev])
    toast.success(`${dropped.length} file${dropped.length > 1 ? 's' : ''} uploaded`)
  }

  const totalSize = files.reduce((s, f) => s + f.size, 0)
  const typeCounts = Object.keys(TYPE_MAP).reduce((acc, k) => ({ ...acc, [k]: files.filter(f => f.type === k).length }), {})

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <Breadcrumb items={[{ label: 'Content' }, { label: 'Media Library' }]} />
          <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mt-1">Media Library</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">{files.length} files · {fmtBytes(totalSize)} used</p>
        </div>
        <Button leftIcon={Upload} onClick={() => inputRef.current?.click()}>Upload Files</Button>
        <input ref={inputRef} type="file" multiple className="hidden" onChange={e => {
          const arr = Array.from(e.target.files)
          const newFiles = arr.map((f, i) => ({
            id: Date.now() + i, name: f.name,
            type: f.type.startsWith('image') ? 'image' : f.type.startsWith('video') ? 'video' : f.type.startsWith('audio') ? 'audio' : 'document',
            size: f.size, dims: null, date: new Date().toISOString().slice(0, 10), folder: 'Uploads', url: `/media/${f.name}`,
          }))
          setFiles(prev => [...newFiles, ...prev])
          toast.success(`${arr.length} file${arr.length > 1 ? 's' : ''} uploaded`)
        }} />
      </div>

      {/* Storage bar */}
      <div className="card p-4">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <HardDrive size={15} className="text-gray-400" />
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Storage</span>
          </div>
          <span className="text-sm text-gray-500 dark:text-gray-400">{fmtBytes(totalSize)} / 5 GB</span>
        </div>
        <div className="w-full h-2 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden flex gap-0.5">
          {Object.entries(typeCounts).map(([type, count]) => {
            const pct = (files.filter(f => f.type === type).reduce((s, f) => s + f.size, 0) / (5 * 1024 * 1024 * 1024)) * 100
            const colors = { image: 'bg-blue-500', video: 'bg-violet-500', document: 'bg-amber-500', audio: 'bg-green-500', archive: 'bg-gray-400' }
            return pct > 0 ? <div key={type} className={cn('h-full', colors[type])} style={{ width: `${pct}%` }} /> : null
          })}
        </div>
        <div className="flex flex-wrap gap-3 mt-2">
          {Object.entries(TYPE_MAP).map(([k, v]) => (
            <div key={k} className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400">
              <span className={cn('w-2 h-2 rounded-full', {
                image: 'bg-blue-500', video: 'bg-violet-500', document: 'bg-amber-500', audio: 'bg-green-500', archive: 'bg-gray-400'
              }[k])} />
              {v.label}s: {typeCounts[k]}
            </div>
          ))}
        </div>
      </div>

      {/* Drop zone */}
      <div
        onDragOver={e => { e.preventDefault(); setDragOver(true) }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
        className={cn(
          'border-2 border-dashed rounded-2xl p-6 text-center transition-all',
          dragOver
            ? 'border-primary-400 bg-primary-50 dark:bg-primary-950/30'
            : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
        )}
      >
        <Upload size={20} className={cn('mx-auto mb-2', dragOver ? 'text-primary-500' : 'text-gray-400')} />
        <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
          {dragOver ? 'Drop files here…' : 'Drag & drop files here, or '}
          {!dragOver && <button onClick={() => inputRef.current?.click()} className="text-primary-600 dark:text-primary-400 hover:underline">browse</button>}
        </p>
        <p className="text-xs text-gray-400 mt-1">Images, videos, PDFs, archives up to 50 MB</p>
      </div>

      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
        <div className="flex flex-wrap gap-2 items-center">
          <div className="relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input value={search} onChange={e => setSearch(e.target.value)}
              placeholder="Search files…"
              className="pl-9 pr-3 h-9 text-sm rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 w-48" />
          </div>
          <div className="flex gap-1 flex-wrap">
            {[['all', 'All'], ['image', 'Images'], ['video', 'Videos'], ['document', 'Docs'], ['audio', 'Audio'], ['archive', 'Archives']].map(([v, l]) => (
              <button key={v} onClick={() => setTypeFilter(v)}
                className={cn('px-3 h-9 text-xs font-medium rounded-xl transition-colors',
                  typeFilter === v
                    ? 'bg-primary-600 text-white'
                    : 'bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700'
                )}>
                {l}
              </button>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-1.5 border border-gray-200 dark:border-gray-700 rounded-xl p-0.5">
          {[{ v: 'grid', Icon: Grid }, { v: 'list', Icon: List }].map(({ v, Icon }) => (
            <button key={v} onClick={() => setView(v)}
              className={cn('p-1.5 rounded-lg transition-colors', view === v ? 'bg-primary-600 text-white' : 'text-gray-400 hover:text-gray-600')}>
              <Icon size={15} />
            </button>
          ))}
        </div>
      </div>

      <div className={cn('flex gap-5', selected ? 'items-start' : '')}>
        {/* File grid / list */}
        <div className="flex-1 min-w-0">
          {filtered.length === 0 ? (
            <div className="card p-16 text-center">
              <FolderOpen size={32} className="mx-auto text-gray-300 dark:text-gray-600 mb-3" />
              <p className="text-sm text-gray-500">No files found</p>
            </div>
          ) : view === 'grid' ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
              {filtered.map(file => (
                <div
                  key={file.id}
                  onClick={() => setSelected(s => s?.id === file.id ? null : file)}
                  className={cn(
                    'card p-3 cursor-pointer group hover:shadow-elevated transition-all',
                    selected?.id === file.id && 'ring-2 ring-primary-500 ring-offset-2 dark:ring-offset-gray-900'
                  )}
                >
                  <FileThumbnail file={file} size="md" />
                  <p className="text-xs font-medium text-gray-700 dark:text-gray-300 mt-2 truncate">{file.name}</p>
                  <p className="text-[10px] text-gray-400 mt-0.5">{fmtBytes(file.size)}</p>
                  <div className="flex items-center gap-1 mt-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button onClick={e => { e.stopPropagation(); handleCopy(file) }}
                      className="flex-1 flex items-center justify-center py-1 text-[10px] text-gray-500 hover:text-primary-600 hover:bg-primary-50 dark:hover:bg-primary-950/30 rounded transition-colors">
                      {copied === file.id ? <Check size={11} className="text-green-500" /> : <Copy size={11} />}
                    </button>
                    <button onClick={e => { e.stopPropagation(); setDeleteTarget(file) }}
                      className="flex-1 flex items-center justify-center py-1 text-[10px] text-gray-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30 rounded transition-colors">
                      <Trash2 size={11} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <Card padding={false}>
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-100 dark:border-gray-700 bg-gray-50/50 dark:bg-gray-800/50">
                    {['File', 'Type', 'Size', 'Folder', 'Date', ''].map(h => (
                      <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50 dark:divide-gray-800">
                  {filtered.map(file => {
                    const t = TYPE_MAP[file.type]
                    const Icon = t.icon
                    return (
                      <tr key={file.id}
                        onClick={() => setSelected(s => s?.id === file.id ? null : file)}
                        className={cn('cursor-pointer hover:bg-gray-50/50 dark:hover:bg-gray-800/50 transition-colors',
                          selected?.id === file.id && 'bg-primary-50/30 dark:bg-primary-950/10'
                        )}>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-3">
                            <div className={cn('w-8 h-8 rounded-lg flex items-center justify-center shrink-0', t.bg)}>
                              <Icon size={15} className={t.color} />
                            </div>
                            <span className="text-sm font-medium text-gray-800 dark:text-gray-200 truncate max-w-[180px]">{file.name}</span>
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <span className={cn('text-xs font-medium px-2 py-0.5 rounded-full capitalize', t.bg, t.color)}>{t.label}</span>
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-500 dark:text-gray-400">{fmtBytes(file.size)}</td>
                        <td className="px-4 py-3 text-xs text-gray-400">{file.folder}</td>
                        <td className="px-4 py-3 text-xs text-gray-400 whitespace-nowrap">{formatDate(file.date)}</td>
                        <td className="px-4 py-3">
                          <Dropdown
                            trigger={<button onClick={e => e.stopPropagation()} className="p-1.5 rounded-lg text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700"><MoreHorizontal size={15} /></button>}
                            align="right"
                            items={[
                              { icon: Eye,      label: 'Preview',   onClick: () => toast.info(`Previewing ${file.name}`) },
                              { icon: Download, label: 'Download',  onClick: () => toast.success(`Downloading ${file.name}`) },
                              { icon: Copy,     label: 'Copy URL',  onClick: () => handleCopy(file) },
                              { type: 'divider' },
                              { icon: Trash2, label: 'Delete', danger: true, onClick: (e) => { e?.stopPropagation?.(); setDeleteTarget(file) } },
                            ]}
                          />
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </Card>
          )}
        </div>

        {/* Detail panel */}
        {selected && (
          <div className="w-64 shrink-0 card p-4 space-y-4">
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold text-gray-800 dark:text-gray-200">Details</p>
              <button onClick={() => setSelected(null)} className="p-1 rounded-lg text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700">
                <X size={14} />
              </button>
            </div>

            <FileThumbnail file={selected} size="lg" />

            <div className="space-y-2.5">
              <div>
                <p className="text-xs text-gray-400 mb-0.5">Filename</p>
                <p className="text-sm font-medium text-gray-700 dark:text-gray-300 break-all">{selected.name}</p>
              </div>
              <div>
                <p className="text-xs text-gray-400 mb-0.5">Type</p>
                <p className="text-sm text-gray-700 dark:text-gray-300 capitalize">{TYPE_MAP[selected.type].label}</p>
              </div>
              <div>
                <p className="text-xs text-gray-400 mb-0.5">File size</p>
                <p className="text-sm text-gray-700 dark:text-gray-300">{fmtBytes(selected.size)}</p>
              </div>
              {selected.dims && (
                <div>
                  <p className="text-xs text-gray-400 mb-0.5">Dimensions</p>
                  <p className="text-sm text-gray-700 dark:text-gray-300">{selected.dims}</p>
                </div>
              )}
              <div>
                <p className="text-xs text-gray-400 mb-0.5">Folder</p>
                <p className="text-sm text-gray-700 dark:text-gray-300">{selected.folder}</p>
              </div>
              <div>
                <p className="text-xs text-gray-400 mb-0.5">Uploaded</p>
                <p className="text-sm text-gray-700 dark:text-gray-300">{formatDate(selected.date)}</p>
              </div>
              <div>
                <p className="text-xs text-gray-400 mb-1">URL</p>
                <div className="flex items-center gap-1.5 bg-gray-100 dark:bg-gray-700 rounded-lg px-2 py-1.5">
                  <code className="text-xs text-gray-600 dark:text-gray-400 flex-1 truncate">{selected.url}</code>
                  <button onClick={() => handleCopy(selected)}
                    className="shrink-0 text-gray-400 hover:text-primary-500 transition-colors">
                    {copied === selected.id ? <Check size={12} className="text-green-500" /> : <Copy size={12} />}
                  </button>
                </div>
              </div>
            </div>

            <div className="flex gap-2 pt-1">
              <Button size="xs" variant="outline" leftIcon={Download} className="flex-1" onClick={() => toast.success('Downloading…')}>Download</Button>
              <Button size="xs" variant="outline" leftIcon={Trash2} className="flex-1 !text-red-500 !border-red-200 hover:!bg-red-50 dark:hover:!bg-red-950/30"
                onClick={() => setDeleteTarget(selected)}>Delete</Button>
            </div>
          </div>
        )}
      </div>

      <ConfirmModal
        open={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        type="danger"
        title="Delete file?"
        message={`"${deleteTarget?.name}" will be permanently deleted and all references to it will break.`}
        confirmText="Delete file"
      />
    </div>
  )
}
