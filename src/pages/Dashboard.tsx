import { ClockWidget } from '../components/dashboard/ClockWidget'
import { TodayTasksWidget } from '../components/dashboard/TodayTasks'
import { HabitsProgressWidget } from '../components/dashboard/HabitsProgress'
import { ActiveProjectsWidget } from '../components/dashboard/ActiveProjects'
import { QuickNotesWidget } from '../components/dashboard/QuickNotes'
import { useTasks } from '../hooks/useTasks'
import { useProjects } from '../hooks/useProjects'
import { useHabits } from '../hooks/useHabits'
import { useNotes } from '../hooks/useNotes'
import { CheckCircle2, FolderOpen, Zap, FileText } from 'lucide-react'
import { WeeklyCalendar } from '../components/WeeklyCalendar'
import { daysUntil, formatDateShort } from '../utils/dates'
import { TaskDateBadge } from '../components/TaskDateBadge'

function StatsBar() {
  const { tasks } = useTasks()
  const { projects } = useProjects()
  const { habits, isCompletedToday } = useHabits()
  const { notes } = useNotes()

  const completedTasks = tasks.filter((t) => t.estado === 'completado').length
  const activeProjects = projects.filter((p) => p.estado === 'activo').length
  const doneHabitsToday = habits.filter(isCompletedToday).length

  const stats = [
    { label: 'Tareas completadas', value: completedTasks, icon: CheckCircle2, color: 'text-green-500' },
    { label: 'Proyectos activos', value: activeProjects, icon: FolderOpen, color: 'text-amber-500' },
    { label: 'Hábitos hoy', value: `${doneHabitsToday}/${habits.length}`, icon: Zap, color: 'text-violet-500' },
    { label: 'Notas', value: notes.length, icon: FileText, color: 'text-emerald-500' },
  ]

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
      {stats.map(({ label, value, icon: Icon, color }) => (
        <div
          key={label}
          className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-xl p-4 flex items-center gap-3"
        >
          <div className={`size-9 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center ${color}`}>
            <Icon className="size-4.5" />
          </div>
          <div>
            <p className="text-xl font-bold text-slate-900 dark:text-white">{value}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">{label}</p>
          </div>
        </div>
      ))}
    </div>
  )
}

function UpcomingTasksWidget() {
  const { tasks } = useTasks()
  const upcoming = tasks
    .filter((task) => task.estado !== 'completado' && daysUntil(task.fechaLimite) >= 0)
    .sort((a, b) => a.fechaLimite.localeCompare(b.fechaLimite))
    .slice(0, 6)

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-5">
      <h2 className="text-sm font-semibold text-slate-800 dark:text-white mb-4">🗓️ Tareas próximas</h2>
      {upcoming.length === 0 ? (
        <p className="text-xs text-slate-400 dark:text-slate-500">No hay tareas próximas.</p>
      ) : (
        <ul className="space-y-2.5">
          {upcoming.map((task) => (
            <li
              key={task.id}
              className="flex items-center justify-between gap-2 rounded-xl p-2.5 bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800"
            >
              <div className="min-w-0">
                <p className="text-xs font-medium text-slate-700 dark:text-slate-200 truncate">
                  {task.titulo}
                </p>
                <p className="text-[11px] text-slate-400 dark:text-slate-500">
                  {formatDateShort(task.fechaLimite)}
                </p>
              </div>
              <TaskDateBadge fechaLimite={task.fechaLimite} />
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export function Dashboard() {
  const { tasks } = useTasks()

  return (
    <div className="flex flex-col gap-5 max-w-6xl">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-1">
          <ClockWidget />
        </div>
        <div className="lg:col-span-2">
          <WeeklyCalendar tasks={tasks} />
        </div>
      </div>

      <StatsBar />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
          <TodayTasksWidget />
        </div>
        <div>
          <HabitsProgressWidget />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <ActiveProjectsWidget />
        <QuickNotesWidget />
      </div>

      <UpcomingTasksWidget />
    </div>
  )
}
