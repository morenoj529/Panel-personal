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
import { currentWeekDays } from '../utils/dates'
import { formatDateShort } from '../utils/dates'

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

function WeekCalendarWidget() {
  const { tasks } = useTasks()
  const days = currentWeekDays()
  const today = new Date().toISOString().slice(0, 10)

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-5">
      <h2 className="text-sm font-semibold text-slate-800 dark:text-white mb-4">📅 Calendario semanal</h2>
      <div className="grid grid-cols-7 gap-1.5">
        {days.map((day) => {
          const dayTasks = tasks.filter((t) => t.fechaLimite === day)
          const isToday = day === today
          const dayDate = new Date(day + 'T00:00:00')
          const dayName = dayDate.toLocaleDateString('es', { weekday: 'short' })
          const dayNum = dayDate.getDate()
          return (
            <div
              key={day}
              className={`
                rounded-xl p-2 text-center border transition-colors
                ${isToday
                  ? 'bg-brand-600 border-brand-600 text-white'
                  : 'bg-slate-50 dark:bg-slate-800/40 border-slate-100 dark:border-slate-800 text-slate-600 dark:text-slate-400'
                }
              `}
            >
              <p className="text-[10px] font-medium uppercase opacity-70">{dayName}</p>
              <p className="text-sm font-bold">{dayNum}</p>
              {dayTasks.length > 0 && (
                <div className={`mt-1 text-[10px] font-medium rounded-full px-1 ${
                  isToday ? 'bg-white/20 text-white' : 'bg-brand-100 dark:bg-brand-900/40 text-brand-600 dark:text-brand-400'
                }`}>
                  {dayTasks.length}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}

export function Dashboard() {
  return (
    <div className="flex flex-col gap-5 max-w-6xl">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-1">
          <ClockWidget />
        </div>
        <div className="lg:col-span-2">
          <WeekCalendarWidget />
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
    </div>
  )
}
