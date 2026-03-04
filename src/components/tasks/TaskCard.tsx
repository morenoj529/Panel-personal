import { useState } from 'react'
import type { Task, Project } from '../../types'
import {
  Calendar, Trash2, Edit2, CheckCircle2, Circle, Clock, ArrowUpRight,
} from 'lucide-react'
import { Badge } from '../common/Badge'
import { ConfirmDialog } from '../common/ConfirmDialog'
import { priorityColor, statusColor, statusLabel } from '../../utils/helpers'
import { formatDateShort, isOverdue } from '../../utils/dates'

interface TaskCardProps {
  task: Task
  projects: Project[]
  onEdit: (task: Task) => void
  onDelete: (id: string) => void
  onToggleStatus: (id: string) => void
  compact?: boolean
}

export function TaskCard({ task, projects, onEdit, onDelete, onToggleStatus, compact }: TaskCardProps) {
  const [confirmOpen, setConfirmOpen] = useState(false)
  const project = projects.find((p) => p.id === task.proyectoId)
  const isDone = task.estado === 'completado'
  const overdue = !isDone && isOverdue(task.fechaLimite)

  return (
    <>
      <div
        className={`
          group relative bg-white dark:bg-slate-900
          border border-slate-100 dark:border-slate-800
          rounded-xl p-4 hover:shadow-md hover:border-slate-200 dark:hover:border-slate-700
          transition-all duration-200 animate-fade-in
          ${isDone ? 'opacity-60' : ''}
        `}
      >
        <div className="flex items-start gap-3">
          {/* Complete toggle */}
          <button
            onClick={() => onToggleStatus(task.id)}
            className="mt-0.5 shrink-0 text-slate-300 dark:text-slate-600 hover:text-brand-500 dark:hover:text-brand-400 transition-colors"
          >
            {isDone ? (
              <CheckCircle2 className="size-5 text-green-500" />
            ) : (
              <Circle className="size-5" />
            )}
          </button>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <h3
              className={`text-sm font-medium text-slate-800 dark:text-white leading-snug ${
                isDone ? 'line-through text-slate-400' : ''
              }`}
            >
              {task.titulo}
            </h3>
            {!compact && task.descripcion && (
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 line-clamp-2">
                {task.descripcion}
              </p>
            )}

            {/* Meta row */}
            <div className="flex flex-wrap items-center gap-1.5 mt-2">
              <Badge label={task.prioridad} className={priorityColor[task.prioridad]} />
              <Badge label={statusLabel[task.estado]} className={statusColor[task.estado]} />
              {project && (
                <Badge
                  label={project.nombre}
                  className="text-slate-500 bg-slate-100 dark:bg-slate-800 dark:text-slate-400"
                />
              )}
              <span
                className={`inline-flex items-center gap-1 text-xs ${
                  overdue
                    ? 'text-red-500'
                    : 'text-slate-400 dark:text-slate-500'
                }`}
              >
                {overdue ? (
                  <ArrowUpRight className="size-3" />
                ) : (
                  <Calendar className="size-3" />
                )}
                {formatDateShort(task.fechaLimite)}
              </span>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
            <button
              onClick={() => onEdit(task)}
              className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
            >
              <Edit2 className="size-3.5" />
            </button>
            <button
              onClick={() => setConfirmOpen(true)}
              className="p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-950/30 text-slate-400 hover:text-red-500 transition-colors"
            >
              <Trash2 className="size-3.5" />
            </button>
          </div>
        </div>
      </div>

      <ConfirmDialog
        isOpen={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={() => onDelete(task.id)}
        message={`¿Eliminar la tarea "${task.titulo}"? Esta acción no se puede deshacer.`}
      />
    </>
  )
}
