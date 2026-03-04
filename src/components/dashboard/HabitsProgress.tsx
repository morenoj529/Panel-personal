import { Zap, Flame, Check } from 'lucide-react'
import { useHabits } from '../../hooks/useHabits'
import { habitStreak } from '../../utils/helpers'
import { Link } from 'react-router-dom'
import { EmptyState } from '../common/EmptyState'

export function HabitsProgressWidget() {
  const { habits, toggleDay, isCompletedToday, weeklyProgress } = useHabits()

  if (habits.length === 0) {
    return (
      <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-5">
        <div className="flex items-center gap-2 mb-4">
          <Zap className="size-4 text-violet-500" />
          <h2 className="text-sm font-semibold text-slate-800 dark:text-white">Hábitos diarios</h2>
        </div>
        <EmptyState icon={<Zap className="size-5" />} title="Sin hábitos" description="Crea hábitos para hacer seguimiento" />
      </div>
    )
  }

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-5">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Zap className="size-4 text-violet-500" />
          <h2 className="text-sm font-semibold text-slate-800 dark:text-white">Hábitos diarios</h2>
        </div>
        <Link to="/habitos" className="text-xs text-brand-600 dark:text-brand-400 hover:underline">
          Ver todos →
        </Link>
      </div>

      <ul className="space-y-2.5">
        {habits.map((h) => {
          const done = isCompletedToday(h)
          const progress = weeklyProgress(h)
          const streak = habitStreak(h.completados)
          return (
            <li key={h.id} className="flex items-center gap-3">
              <button
                onClick={() => toggleDay(h.id)}
                className={`
                  size-6 rounded-full flex items-center justify-center shrink-0 transition-all duration-200
                  ${done ? `${h.color} text-white` : 'border-2 border-slate-200 dark:border-slate-700 hover:border-slate-400'}
                `}
              >
                {done && <Check className="size-3" />}
              </button>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-0.5">
                  <span className={`text-xs font-medium ${done ? 'text-slate-400 line-through' : 'text-slate-700 dark:text-slate-200'}`}>
                    {h.nombre}
                  </span>
                  <div className="flex items-center gap-1 text-[10px] text-slate-400">
                    <Flame className={`size-3 ${streak > 0 ? 'text-orange-400' : ''}`} />
                    {streak}
                  </div>
                </div>
                <div className="h-1 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className={`h-full ${h.color} rounded-full transition-all`}
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
            </li>
          )
        })}
      </ul>

      <div className="mt-3 pt-3 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400">
        {habits.filter(isCompletedToday).length}/{habits.length} completados hoy
      </div>
    </div>
  )
}
