import { AlertTriangle, Calendar, Clock3 } from 'lucide-react'
import { daysUntil, formatDateShort } from '../utils/dates'

interface TaskDateBadgeProps {
  fechaLimite: string
  completed?: boolean
}

export function TaskDateBadge({
  fechaLimite,
  completed = false,
}: TaskDateBadgeProps) {
  const diff = daysUntil(fechaLimite)

  if (!completed && diff < 0) {
    return (
      <span className="inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full bg-red-50 text-red-600 dark:bg-red-950/40 dark:text-red-400">
        <AlertTriangle className="size-3" />
        Vencida · {formatDateShort(fechaLimite)}
      </span>
    )
  }

  if (diff === 1) {
    return (
      <span className="inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full bg-amber-50 text-amber-600 dark:bg-amber-950/40 dark:text-amber-400">
        <Clock3 className="size-3" />
        Mañana
      </span>
    )
  }

  if (diff > 1) {
    return (
      <span className="inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full bg-brand-50 text-brand-600 dark:bg-brand-950/40 dark:text-brand-400">
        <Calendar className="size-3" />
        En {diff} días
      </span>
    )
  }

  return (
    <span className="inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400">
      <Calendar className="size-3" />
      {formatDateShort(fechaLimite)}
    </span>
  )
}
