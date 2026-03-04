import { useCallback } from 'react'
import { useAppContext } from '../store/AppContext'
import type { Habit } from '../types'
import { generateId } from '../utils/helpers'
import { today, currentWeekDays } from '../utils/dates'

export function useHabits() {
  const { state, dispatch } = useAppContext()

  const addHabit = useCallback(
    (data: Omit<Habit, 'id' | 'createdAt' | 'completados'>) => {
      dispatch({
        type: 'ADD_HABIT',
        payload: {
          ...data,
          id: generateId(),
          completados: [],
          createdAt: new Date().toISOString(),
        },
      })
    },
    [dispatch]
  )

  const updateHabit = useCallback(
    (habit: Habit) => dispatch({ type: 'UPDATE_HABIT', payload: habit }),
    [dispatch]
  )

  const deleteHabit = useCallback(
    (id: string) => dispatch({ type: 'DELETE_HABIT', payload: id }),
    [dispatch]
  )

  const toggleDay = useCallback(
    (id: string, date: string = today()) =>
      dispatch({ type: 'TOGGLE_HABIT_DAY', payload: { id, date } }),
    [dispatch]
  )

  const weekDays = currentWeekDays()

  const weeklyProgress = (habit: Habit): number => {
    const done = weekDays.filter((d) => habit.completados.includes(d)).length
    return Math.round((done / weekDays.length) * 100)
  }

  const isCompletedToday = (habit: Habit) => habit.completados.includes(today())

  return {
    habits: state.habits,
    addHabit,
    updateHabit,
    deleteHabit,
    toggleDay,
    weeklyProgress,
    isCompletedToday,
    weekDays,
  }
}
