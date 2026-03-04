import { useState } from 'react'
import type { Habit } from '../../types'
import { Edit2, Trash2, Flame, Check } from 'lucide-react'
import { ConfirmDialog } from '../common/ConfirmDialog'
import { habitStreak } from '../../utils/helpers'
import { formatDateShort } from '../../utils/dates'

interface HabitCardProps {
  habit: Habit
  weekDays: string[]
  isCompletedToday: boolean
  weeklyProgress: number
  onToggleDay: (id: string, date: string) => void
  onEdit: (habit: Habit) => void
  onDelete: (id: string) => void
}

export function HabitCard({
  habit,
  weekDays,
  isCompletedToday,
  weeklyProgress,
  onToggleDay,
  onEdit,
  onDelete,
}: HabitCardProps) {
  const [confirmOpen, setConfirmOpen] = useState(false)
  const streak = habitStreak(habit.completados)

  return (
    <>
      <div className="group bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-xl p-4 hover:shadow-md hover:border-slate-200 dark:hover:border-slate-700 transition-all duration-200 animate-fade-in">
        {/* Header */}
        <div className="flex items-start justify-between gap-2 mb-3">
          <div className="flex items-center gap-2.5">
            <div className={`size-3 rounded-full ${habit.color} shrink-0`} />
            <div>
              <h3 className="text-sm font-semibold text-slate-800 dark:text-white">{habit.nombre}</h3>
              {habit.descripcion && (
                <p className="text-xs text-slate-400 dark:text-slate-500">{habit.descripcion}</p>
              )}
            </div>
          </div>
          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
            <button
              onClick={() => onEdit(habit)}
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

        {/* Week days */}
        <div className="flex gap-1.5 mb-3">
          {weekDays.map((day) => {
            const done = habit.completados.includes(day)
            const dayLabel = formatDateShort(day).split(' ')[0]
            return (
              <button
                key={day}
                onClick={() => onToggleDay(habit.id, day)}
                title={formatDateShort(day)}
                className={`
                  flex-1 flex flex-col items-center gap-0.5 py-1.5 rounded-lg text-xs font-medium
                  transition-all duration-150
                  ${
                    done
                      ? `${habit.color} text-white`
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
                  }
                `}
              >
                <span className="text-[9px] uppercase">{dayLabel.slice(0, 1)}</span>
                {done ? <Check className="size-3" /> : <span className="size-3" />}
              </button>
            )
          })}
        </div>

        {/* Stats */}
        <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
          <div className="flex items-center gap-1">
            <Flame className={`size-3.5 ${streak > 0 ? 'text-orange-500' : 'text-slate-300'}`} />
            <span>{streak} día{streak !== 1 ? 's' : ''} de racha</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-20 h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
              <div
                className={`h-full ${habit.color} rounded-full transition-all duration-300`}
                style={{ width: `${weeklyProgress}%` }}
              />
            </div>
            <span>{weeklyProgress}% sem.</span>
          </div>
        </div>
      </div>

      <ConfirmDialog
        isOpen={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={() => onDelete(habit.id)}
        message={`¿Eliminar el hábito "${habit.nombre}" y todo su historial?`}
      />
    </>
  )
}
