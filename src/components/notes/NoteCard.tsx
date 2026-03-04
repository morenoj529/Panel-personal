import { useState } from 'react'
import type { Note } from '../../types'
import { Trash2 } from 'lucide-react'
import { ConfirmDialog } from '../common/ConfirmDialog'
import { formatDateShort } from '../../utils/dates'

interface NoteCardProps {
  note: Note
  isActive: boolean
  onSelect: (note: Note) => void
  onDelete: (id: string) => void
}

export function NoteCard({ note, isActive, onSelect, onDelete }: NoteCardProps) {
  const [confirmOpen, setConfirmOpen] = useState(false)

  return (
    <>
      <div
        className={`
          group relative cursor-pointer rounded-xl p-3.5 border transition-all duration-150
          ${
            isActive
              ? 'bg-brand-50 dark:bg-brand-950/30 border-brand-200 dark:border-brand-800'
              : 'bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-800 hover:border-slate-200 dark:hover:border-slate-700 hover:shadow-sm'
          }
        `}
        onClick={() => onSelect(note)}
      >
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 min-w-0">
            <h3
              className={`text-sm font-medium truncate ${
                isActive
                  ? 'text-brand-700 dark:text-brand-300'
                  : 'text-slate-800 dark:text-white'
              }`}
            >
              {note.titulo || 'Sin título'}
            </h3>
            <p className="text-xs text-slate-400 dark:text-slate-500 line-clamp-2 mt-0.5">
              {note.contenido}
            </p>
          </div>
          <button
            onClick={(e) => {
              e.stopPropagation()
              setConfirmOpen(true)
            }}
            className="opacity-0 group-hover:opacity-100 p-1 rounded-lg hover:bg-red-50 dark:hover:bg-red-950/30 text-slate-400 hover:text-red-500 transition-all shrink-0"
          >
            <Trash2 className="size-3.5" />
          </button>
        </div>
        <p className="text-[10px] text-slate-300 dark:text-slate-600 mt-1.5">
          {formatDateShort(note.updatedAt.slice(0, 10))}
        </p>
      </div>

      <ConfirmDialog
        isOpen={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={() => onDelete(note.id)}
        message={`¿Eliminar la nota "${note.titulo || 'Sin título'}"?`}
      />
    </>
  )
}
