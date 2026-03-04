import { useMemo, useState } from 'react'
import type { Task } from '../types'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { formatDayHeader, today, weekDaysByOffset } from '../utils/dates'

interface WeeklyCalendarProps {
  tasks: Task[]
  title?: string
}

export function WeeklyCalendar({
  tasks,
  title = 'Calendario semanal',
}: WeeklyCalendarProps) {
  const [weekOffset, setWeekOffset] = useState(0)
  const days = useMemo(() => weekDaysByOffset(weekOffset), [weekOffset])
  const todayIso = today()

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-5">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-sm font-semibold text-slate-800 dark:text-white">📅 {title}</h2>
        <div className="inline-flex items-center gap-1">
          <button
            onClick={() => setWeekOffset((prev) => prev - 1)}
            className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-500"
            aria-label="Semana anterior"
          >
            <ChevronLeft className="size-4" />
          </button>
          <button
            onClick={() => setWeekOffset((prev) => prev + 1)}
            className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-500"
            aria-label="Semana siguiente"
          >
            <ChevronRight className="size-4" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-7 gap-2">
        {days.map((day) => {
          const dayTasks = tasks
            .filter((task) => task.fechaLimite === day)
            .sort((a, b) => a.titulo.localeCompare(b.titulo))
          const head = formatDayHeader(day)
          const isToday = day === todayIso

          return (
            <div
              key={day}
              className={`rounded-xl border p-2.5 min-h-36 ${
                isToday
                  ? 'bg-brand-50 dark:bg-brand-950/20 border-brand-200 dark:border-brand-800'
                  : 'bg-slate-50 dark:bg-slate-900/50 border-slate-100 dark:border-slate-800'
              }`}
            >
              <div className="mb-2">
                <p className="text-[10px] uppercase font-semibold tracking-wide text-slate-500 dark:text-slate-400">
                  {head.shortWeekday}
                </p>
                <p className={`text-sm font-bold ${isToday ? 'text-brand-700 dark:text-brand-400' : 'text-slate-700 dark:text-slate-200'}`}>
                  {head.dayNumber} {head.monthShort}
                </p>
              </div>

              <div className="space-y-1">
                {dayTasks.length === 0 ? (
                  <p className="text-[11px] text-slate-400 dark:text-slate-500">Sin tareas</p>
                ) : (
                  dayTasks.map((task) => (
                    <div
                      key={task.id}
                      className="rounded-lg px-2 py-1.5 bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700"
                    >
                      <p className="text-[11px] font-medium text-slate-700 dark:text-slate-200 truncate">
                        {task.titulo}
                      </p>
                    </div>
                  ))
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
