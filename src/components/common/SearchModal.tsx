import { useEffect, useRef } from 'react'
import { Search, CheckSquare, FolderOpen, Zap, FileText, X } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useSearch, type SearchResult } from '../../hooks/useSearch'

const typeIcon = {
  task: <CheckSquare className="size-4 text-brand-500" />,
  project: <FolderOpen className="size-4 text-amber-500" />,
  habit: <Zap className="size-4 text-violet-500" />,
  note: <FileText className="size-4 text-emerald-500" />,
}

const typeRoute: Record<SearchResult['type'], string> = {
  task: '/tareas',
  project: '/proyectos',
  habit: '/habitos',
  note: '/notas',
}

interface SearchModalProps {
  isOpen: boolean
  onClose: () => void
}

export function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const { query, setQuery, results } = useSearch()
  const inputRef = useRef<HTMLInputElement>(null)
  const navigate = useNavigate()

  useEffect(() => {
    if (isOpen) {
      setQuery('')
      setTimeout(() => inputRef.current?.focus(), 50)
    }
  }, [isOpen, setQuery])

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        if (!isOpen) onClose()
      }
    }
    document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [isOpen, onClose])

  if (!isOpen) return null

  const handleSelect = (r: SearchResult) => {
    navigate(typeRoute[r.type])
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-24 px-4">
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative w-full max-w-xl bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-100 dark:border-slate-800 animate-scale-in overflow-hidden">
        {/* Input */}
        <div className="flex items-center gap-3 px-4 py-3 border-b border-slate-100 dark:border-slate-800">
          <Search className="size-5 text-slate-400 shrink-0" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar tareas, proyectos, hábitos, notas..."
            className="flex-1 bg-transparent text-slate-900 dark:text-white placeholder:text-slate-400 text-sm outline-none"
          />
          {query && (
            <button onClick={() => setQuery('')} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
              <X className="size-4" />
            </button>
          )}
        </div>

        {/* Results */}
        {results.length > 0 ? (
          <ul className="max-h-80 overflow-y-auto p-2">
            {results.map((r) => (
              <li key={`${r.type}-${r.id}`}>
                <button
                  onClick={() => handleSelect(r)}
                  className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 text-left transition-colors"
                >
                  {typeIcon[r.type]}
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-slate-800 dark:text-white truncate">{r.title}</p>
                    <p className="text-xs text-slate-400">{r.subtitle}</p>
                  </div>
                </button>
              </li>
            ))}
          </ul>
        ) : query ? (
          <div className="py-8 text-center text-sm text-slate-400">Sin resultados para "{query}"</div>
        ) : (
          <div className="py-6 text-center text-xs text-slate-400">Escribe para buscar en todo el Panel</div>
        )}
      </div>
    </div>
  )
}
