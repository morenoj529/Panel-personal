import { useCallback } from 'react'
import { useAppContext } from '../store/AppContext'
import type { Task, TaskStatus } from '../types'
import { generateId } from '../utils/helpers'
import { today } from '../utils/dates'

export function useTasks() {
  const { state, dispatch } = useAppContext()

  const addTask = useCallback(
    (data: Omit<Task, 'id' | 'createdAt'>) => {
      dispatch({
        type: 'ADD_TASK',
        payload: { ...data, id: generateId(), createdAt: new Date().toISOString() },
      })
    },
    [dispatch]
  )

  const updateTask = useCallback(
    (task: Task) => dispatch({ type: 'UPDATE_TASK', payload: task }),
    [dispatch]
  )

  const deleteTask = useCallback(
    (id: string) => dispatch({ type: 'DELETE_TASK', payload: id }),
    [dispatch]
  )

  const setStatus = useCallback(
    (id: string, estado: TaskStatus) => {
      const task = state.tasks.find((t) => t.id === id)
      if (task) dispatch({ type: 'UPDATE_TASK', payload: { ...task, estado } })
    },
    [state.tasks, dispatch]
  )

  const todayTasks = state.tasks.filter((t) => t.fechaLimite === today())

  return { tasks: state.tasks, todayTasks, addTask, updateTask, deleteTask, setStatus }
}
