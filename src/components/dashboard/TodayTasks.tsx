import { CheckCircle2, Circle, Calendar } from 'lucide-react'
import { useTasks } from '../../hooks/useTasks'
import { useProjects } from '../../hooks/useProjects'
import { priorityColor, statusLabel } from '../../utils/helpers'
import { Badge } from '../common/Badge'
import { EmptyState } from '../common/EmptyState'
import { Link } from 'react-router-dom'

export function TodayTasksWidget() {
  const { todayTasks, setStatus } = useTasks()
  const { projects } = useProjects()

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-5">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Calendar className="size-4 text-brand-500" />
          <h2 className="text-sm font-semibold text-slate-800 dark:text-white">Tareas de hoy</h2>
        </div>
        <Link
          to="/tareas"
          className="text-xs text-brand-600 dark:text-brand-400 hover:underline"
        >
          Ver todas →
        </Link>
      </div>

      {todayTasks.length === 0 ? (
        <EmptyState
          icon={<CheckCircle2 className="size-5" />}
          title="Sin tareas para hoy"
          description="Añade tareas con fecha de hoy"
        />
      ) : (
        <ul className="space-y-2">
          {todayTasks.map((t) => {
            const project = projects.find((p) => p.id === t.proyectoId)
            const isDone = t.estado === 'completado'
            return (
              <li
                key={t.id}
                className="flex items-center gap-2.5 py-1.5 group"
              >
                <button
                  onClick={() =>
                    setStatus(t.id, isDone ? 'pendiente' : 'completado')
                  }
                  className="shrink-0 text-slate-300 dark:text-slate-600 hover:text-brand-500 transition-colors"
                >
                  {isDone ? (
                    <CheckCircle2 className="size-4.5 text-green-500" />
                  ) : (
                    <Circle className="size-4.5" />
                  )}
                </button>
                <span
                  className={`flex-1 text-xs text-slate-700 dark:text-slate-200 ${
                    isDone ? 'line-through text-slate-400' : ''
                  }`}
                >
                  {t.titulo}
                </span>
                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Badge label={t.prioridad} className={priorityColor[t.prioridad]} />
                  {project && (
                    <Badge
                      label={project.nombre}
                      className="text-slate-400 bg-slate-100 dark:bg-slate-800"
                    />
                  )}
                </div>
              </li>
            )
          })}
        </ul>
      )}

      {/* Summary */}
      {todayTasks.length > 0 && (
        <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center gap-2">
          <div className="flex-1 h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-green-500 rounded-full transition-all duration-500"
              style={{
                width: `${Math.round(
                  (todayTasks.filter((t) => t.estado === 'completado').length /
                    todayTasks.length) *
                    100
                )}%`,
              }}
            />
          </div>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            {todayTasks.filter((t) => t.estado === 'completado').length}/
            {todayTasks.length} completadas
          </span>
        </div>
      )}
    </div>
  )
}
