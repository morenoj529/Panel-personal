import { useState } from 'react'
import type { Project, Task } from '../../types'
import { Edit2, Trash2, CheckSquare } from 'lucide-react'
import { Badge } from '../common/Badge'
import { ConfirmDialog } from '../common/ConfirmDialog'
import { projectStatusColor, calcProjectProgress } from '../../utils/helpers'
import { formatDateShort } from '../../utils/dates'

interface ProjectCardProps {
  project: Project
  tasks: Task[]
  onEdit: (project: Project) => void
  onDelete: (id: string) => void
}

export function ProjectCard({ project, tasks, onEdit, onDelete }: ProjectCardProps) {
  const [confirmOpen, setConfirmOpen] = useState(false)
  const progress = calcProjectProgress(tasks, project.id)
  const projectTasks = tasks.filter((t) => t.proyectoId === project.id)
  const doneTasks = projectTasks.filter((t) => t.estado === 'completado')

  return (
    <>
      <div className="group bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-xl p-5 hover:shadow-md hover:border-slate-200 dark:hover:border-slate-700 transition-all duration-200 animate-fade-in">
        {/* Header */}
        <div className="flex items-start justify-between gap-2 mb-3">
          <div className="flex-1 min-w-0">
            <h3 className="text-sm font-semibold text-slate-800 dark:text-white truncate">
              {project.nombre}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 line-clamp-2">
              {project.descripcion}
            </p>
          </div>
          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
            <button
              onClick={() => onEdit(project)}
              className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-600 transition-colors"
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

        {/* Progress bar */}
        <div className="mb-3">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-xs text-slate-500 dark:text-slate-400">Progreso</span>
            <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">{progress}%</span>
          </div>
          <div className="h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-brand-500 rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Badge
              label={project.estado}
              className={projectStatusColor[project.estado]}
            />
            <span className="text-xs text-slate-400 dark:text-slate-500">
              Inicio: {formatDateShort(project.fechaInicio)}
            </span>
          </div>
          <div className="flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
            <CheckSquare className="size-3.5" />
            {doneTasks.length}/{projectTasks.length}
          </div>
        </div>
      </div>

      <ConfirmDialog
        isOpen={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={() => onDelete(project.id)}
        message={`¿Eliminar el proyecto "${project.nombre}"? Las tareas asociadas no se eliminarán.`}
      />
    </>
  )
}
