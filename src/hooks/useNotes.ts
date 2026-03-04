import { useCallback } from 'react'
import { useAppContext } from '../store/AppContext'
import type { Note } from '../types'
import { generateId } from '../utils/helpers'

export function useNotes() {
  const { state, dispatch } = useAppContext()

  const addNote = useCallback(
    (data: Omit<Note, 'id' | 'createdAt' | 'updatedAt'>) => {
      const now = new Date().toISOString()
      dispatch({
        type: 'ADD_NOTE',
        payload: { ...data, id: generateId(), createdAt: now, updatedAt: now },
      })
    },
    [dispatch]
  )

  const updateNote = useCallback(
    (note: Note) =>
      dispatch({
        type: 'UPDATE_NOTE',
        payload: { ...note, updatedAt: new Date().toISOString() },
      }),
    [dispatch]
  )

  const deleteNote = useCallback(
    (id: string) => dispatch({ type: 'DELETE_NOTE', payload: id }),
    [dispatch]
  )

  return { notes: state.notes, addNote, updateNote, deleteNote }
}
