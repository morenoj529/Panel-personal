import { useCallback } from 'react'
import { useAppContext } from '../store/AppContext'
import type { Project } from '../types'
import { generateId } from '../utils/helpers'

export function useProjects() {
  const { state, dispatch } = useAppContext()

  const addProject = useCallback(
    (data: Omit<Project, 'id' | 'createdAt'>) => {
      dispatch({
        type: 'ADD_PROJECT',
        payload: { ...data, id: generateId(), createdAt: new Date().toISOString() },
      })
    },
    [dispatch]
  )

  const updateProject = useCallback(
    (project: Project) => dispatch({ type: 'UPDATE_PROJECT', payload: project }),
    [dispatch]
  )

  const deleteProject = useCallback(
    (id: string) => dispatch({ type: 'DELETE_PROJECT', payload: id }),
    [dispatch]
  )

  const activeProjects = state.projects.filter((p) => p.estado === 'activo')

  return {
    projects: state.projects,
    activeProjects,
    addProject,
    updateProject,
    deleteProject,
  }
}
