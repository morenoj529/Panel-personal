import { format, isToday, parseISO, differenceInCalendarDays, startOfWeek, endOfWeek, eachDayOfInterval } from 'date-fns'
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

export const formatTime = (date: Date) => format(date, 'HH:mm:ss')

export const formatFullDate = (date: Date) =>
  format(date, "EEEE, d 'de' MMMM 'de' yyyy", { locale: es })
