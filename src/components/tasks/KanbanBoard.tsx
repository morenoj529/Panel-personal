import type { Task, Project, TaskStatus } from '../../types'
import { TaskCard } from './TaskCard'
import { statusLabel } from '../../utils/helpers'
import { EmptyState } from '../common/EmptyState'
import { CheckSquare } from 'lucide-react'

const columns: { id: TaskStatus; label: string; color: string }[] = [
  { id: 'pendiente', label: statusLabel.pendiente, color: 'border-t-slate-400' },
  { id: 'enProgreso', label: statusLabel.enProgreso, color: 'border-t-brand-500' },
  { id: 'completado', label: statusLabel.completado, color: 'border-t-green-500' },
]

interface KanbanBoardProps {
  tasks: Task[]
  projects: Project[]
  onEdit: (task: Task) => void
  onDelete: (id: string) => void
  onStatusChange: (id: string, status: TaskStatus) => void
}

export function KanbanBoard({ tasks, projects, onEdit, onDelete, onStatusChange }: KanbanBoardProps) {
  const toggleStatus = (id: string) => {
    const task = tasks.find((t) => t.id === id)
    if (!task) return
    const next: TaskStatus =
      task.estado === 'pendiente'
        ? 'enProgreso'
        : task.estado === 'enProgreso'
        ? 'completado'
        : 'pendiente'
    onStatusChange(id, next)
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {columns.map((col) => {
        const colTasks = tasks.filter((t) => t.estado === col.id)
        return (
          <div
            key={col.id}
            className={`
              bg-slate-50 dark:bg-slate-900/50
              rounded-xl border-t-2 border border-slate-200 dark:border-slate-800
              ${col.color} p-3
            `}
          >
            <div className="flex items-center justify-between mb-3 px-1">
              <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                {col.label}
              </h3>
              <span className="text-xs bg-slate-200 dark:bg-slate-700 text-slate-500 dark:text-slate-400 rounded-full px-2 py-0.5">
                {colTasks.length}
              </span>
            </div>
            <div className="flex flex-col gap-2">
              {colTasks.length === 0 ? (
                <EmptyState
                  icon={<CheckSquare className="size-5" />}
                  title="Sin tareas"
                />
              ) : (
                colTasks.map((task) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    projects={projects}
                    onEdit={onEdit}
                    onDelete={onDelete}
                    onToggleStatus={toggleStatus}
                    compact
                  />
                ))
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
}
