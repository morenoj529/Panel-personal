import { FileText, Plus } from 'lucide-react'
import { useNotes } from '../../hooks/useNotes'
import { Link } from 'react-router-dom'
import { formatDateShort } from '../../utils/dates'
import { EmptyState } from '../common/EmptyState'

export function QuickNotesWidget() {
  const { notes } = useNotes()
  const recent = notes.slice(0, 3)

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-5">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <FileText className="size-4 text-emerald-500" />
          <h2 className="text-sm font-semibold text-slate-800 dark:text-white">Notas rápidas</h2>
        </div>
        <Link to="/notas" className="text-xs text-brand-600 dark:text-brand-400 hover:underline">
          Ver todas →
        </Link>
      </div>

      {recent.length === 0 ? (
        <EmptyState icon={<FileText className="size-5" />} title="Sin notas" />
      ) : (
        <ul className="space-y-2.5">
          {recent.map((n) => (
            <li
              key={n.id}
              className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800"
            >
              <p className="text-xs font-medium text-slate-700 dark:text-slate-200 truncate">
                {n.titulo || 'Sin título'}
              </p>
              <p className="text-xs text-slate-400 dark:text-slate-500 line-clamp-1 mt-0.5">
                {n.contenido}
              </p>
              <p className="text-[10px] text-slate-300 dark:text-slate-600 mt-1">
                {formatDateShort(n.updatedAt.slice(0, 10))}
              </p>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
