import { FolderOpen } from 'lucide-react'
import { useProjects } from '../../hooks/useProjects'
import { useTasks } from '../../hooks/useTasks'
import { calcProjectProgress, projectStatusColor } from '../../utils/helpers'
import { Badge } from '../common/Badge'
import { Link } from 'react-router-dom'
import { EmptyState } from '../common/EmptyState'

export function ActiveProjectsWidget() {
  const { activeProjects } = useProjects()
  const { tasks } = useTasks()

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-5">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <FolderOpen className="size-4 text-amber-500" />
          <h2 className="text-sm font-semibold text-slate-800 dark:text-white">Proyectos activos</h2>
        </div>
        <Link to="/proyectos" className="text-xs text-brand-600 dark:text-brand-400 hover:underline">
          Ver todos →
        </Link>
      </div>

      {activeProjects.length === 0 ? (
        <EmptyState icon={<FolderOpen className="size-5" />} title="Sin proyectos activos" />
      ) : (
        <ul className="space-y-3">
          {activeProjects.slice(0, 4).map((p) => {
            const progress = calcProjectProgress(tasks, p.id)
            return (
              <li key={p.id}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-medium text-slate-700 dark:text-slate-200 truncate flex-1">
                    {p.nombre}
                  </span>
                  <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 ml-2 shrink-0">
                    {progress}%
                  </span>
                </div>
                <div className="h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-brand-500 rounded-full transition-all duration-500"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
