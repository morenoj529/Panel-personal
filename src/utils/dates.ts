import {
  addDays,
  addWeeks,
  differenceInCalendarDays,
  eachDayOfInterval,
  endOfWeek,
  format,
  isToday,
  parseISO,
  startOfWeek,
} from 'date-fns'
import { es } from 'date-fns/locale'

export const today = () => format(new Date(), 'yyyy-MM-dd')

export const formatDate = (iso: string) =>
  format(parseISO(iso), "d 'de' MMMM, yyyy", { locale: es })

export const formatDateShort = (iso: string) =>
  format(parseISO(iso), 'd MMM', { locale: es })

export const isDateToday = (iso: string) => isToday(parseISO(iso))

export const isOverdue = (iso: string) =>
  differenceInCalendarDays(new Date(), parseISO(iso)) > 0

export const getDayOfWeek = (iso: string) =>
  format(parseISO(iso), 'EEEE', { locale: es })

export const currentWeekDays = (): string[] => {
  const now = new Date()
  const start = startOfWeek(now, { weekStartsOn: 1 })
  const end = endOfWeek(now, { weekStartsOn: 1 })
  return eachDayOfInterval({ start, end }).map((d) => format(d, 'yyyy-MM-dd'))
}

export const weekDaysByOffset = (weekOffset = 0): string[] => {
  const base = addWeeks(new Date(), weekOffset)
  const start = startOfWeek(base, { weekStartsOn: 1 })
  const end = endOfWeek(base, { weekStartsOn: 1 })
  return eachDayOfInterval({ start, end }).map((d) => format(d, 'yyyy-MM-dd'))
}

export const isoTomorrow = () => format(addDays(new Date(), 1), 'yyyy-MM-dd')

export const daysUntil = (iso: string) =>
  differenceInCalendarDays(parseISO(iso), new Date())

export type TaskDateFilter =
  | 'hoy'
  | 'manana'
  | 'estaSemana'
  | 'proximaSemana'
  | 'todas'

export const matchesTaskDateFilter = (
  iso: string,
  filter: TaskDateFilter
): boolean => {
  if (filter === 'todas') return true

  const target = parseISO(iso)
  const now = new Date()

  if (filter === 'hoy') {
    return format(target, 'yyyy-MM-dd') === format(now, 'yyyy-MM-dd')
  }

  if (filter === 'manana') {
    return format(target, 'yyyy-MM-dd') === isoTomorrow()
  }

  if (filter === 'estaSemana') {
    const start = startOfWeek(now, { weekStartsOn: 1 })
    const end = endOfWeek(now, { weekStartsOn: 1 })
    return target >= start && target <= end
  }

  const nextWeekBase = addWeeks(now, 1)
  const nextStart = startOfWeek(nextWeekBase, { weekStartsOn: 1 })
  const nextEnd = endOfWeek(nextWeekBase, { weekStartsOn: 1 })
  return target >= nextStart && target <= nextEnd
}

export const formatTime = (date: Date) => format(date, 'HH:mm:ss')

export const formatFullDate = (date: Date) =>
  format(date, "EEEE, d 'de' MMMM 'de' yyyy", { locale: es })

export const formatDayHeader = (iso: string) => {
  const date = parseISO(iso)
  return {
    shortWeekday: format(date, 'EEE', { locale: es }),
    dayNumber: format(date, 'd'),
    monthShort: format(date, 'MMM', { locale: es }),
  }
}
