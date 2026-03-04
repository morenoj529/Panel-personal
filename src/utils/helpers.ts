export const generateId = () =>
  `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`

export const capitalize = (s: string) =>
  s.charAt(0).toUpperCase() + s.slice(1)

export const clamp = (val: number, min: number, max: number) =>
  Math.min(Math.max(val, min), max)

export const calcProjectProgress = (
  tasks: Array<{ proyectoId?: string; estado: string }>,
  projectId: string
): number => {
  const projectTasks = tasks.filter((t) => t.proyectoId === projectId)
  if (projectTasks.length === 0) return 0
  const done = projectTasks.filter((t) => t.estado === 'completado').length
  return Math.round((done / projectTasks.length) * 100)
}

export const habitStreak = (completados: string[]): number => {
  if (completados.length === 0) return 0
  const sorted = [...completados].sort().reverse()
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  let streak = 0
  let current = new Date(today)
  for (const dateStr of sorted) {
    const d = new Date(dateStr)
    d.setHours(0, 0, 0, 0)
    const diff = Math.round((current.getTime() - d.getTime()) / 86400000)
    if (diff === 0 || diff === 1) {
      streak++
      current = d
    } else {
      break
    }
  }
  return streak
}

export const priorityOrder: Record<string, number> = {
  alta: 0,
  media: 1,
  baja: 2,
}

export const priorityColor: Record<string, string> = {
  alta: 'text-red-500 bg-red-50 dark:bg-red-950/40 dark:text-red-400',
  media: 'text-amber-500 bg-amber-50 dark:bg-amber-950/40 dark:text-amber-400',
  baja: 'text-green-600 bg-green-50 dark:bg-green-950/40 dark:text-green-400',
}

export const statusColor: Record<string, string> = {
  pendiente: 'text-slate-500 bg-slate-100 dark:bg-slate-800 dark:text-slate-400',
  enProgreso: 'text-brand-600 bg-brand-50 dark:bg-brand-950/40 dark:text-brand-400',
  completado: 'text-green-600 bg-green-50 dark:bg-green-950/40 dark:text-green-400',
}

export const statusLabel: Record<string, string> = {
  pendiente: 'Pendiente',
  enProgreso: 'En Progreso',
  completado: 'Completado',
}

export const projectStatusColor: Record<string, string> = {
  activo: 'text-brand-600 bg-brand-50 dark:bg-brand-950/40 dark:text-brand-400',
  pausado: 'text-amber-500 bg-amber-50 dark:bg-amber-950/40 dark:text-amber-400',
  completado: 'text-green-600 bg-green-50 dark:bg-green-950/40 dark:text-green-400',
}

export const habitColors = [
  'bg-violet-500',
  'bg-blue-500',
  'bg-emerald-500',
  'bg-rose-500',
  'bg-amber-500',
  'bg-cyan-500',
  'bg-pink-500',
  'bg-indigo-500',
]
