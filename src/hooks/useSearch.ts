import { useState, useMemo } from 'react'
import { useAppContext } from '../store/AppContext'

export interface SearchResult {
  type: 'task' | 'project' | 'habit' | 'note'
  id: string
  title: string
  subtitle: string
}

export function useSearch() {
  const { state } = useAppContext()
  const [query, setQuery] = useState('')

  const results: SearchResult[] = useMemo(() => {
    if (!query.trim()) return []
    const q = query.toLowerCase()

    const tasks: SearchResult[] = state.tasks
      .filter(
        (t) =>
          t.titulo.toLowerCase().includes(q) ||
          t.descripcion.toLowerCase().includes(q)
      )
      .map((t) => ({
        type: 'task',
        id: t.id,
        title: t.titulo,
        subtitle: `Tarea · ${t.estado}`,
      }))

    const projects: SearchResult[] = state.projects
      .filter(
        (p) =>
          p.nombre.toLowerCase().includes(q) ||
          p.descripcion.toLowerCase().includes(q)
      )
      .map((p) => ({
        type: 'project',
        id: p.id,
        title: p.nombre,
        subtitle: `Proyecto · ${p.estado}`,
      }))

    const habits: SearchResult[] = state.habits
      .filter((h) => h.nombre.toLowerCase().includes(q))
      .map((h) => ({
        type: 'habit',
        id: h.id,
        title: h.nombre,
        subtitle: 'Hábito',
      }))

    const notes: SearchResult[] = state.notes
      .filter(
        (n) =>
          n.titulo.toLowerCase().includes(q) ||
          n.contenido.toLowerCase().includes(q)
      )
      .map((n) => ({
        type: 'note',
        id: n.id,
        title: n.titulo,
        subtitle: 'Nota',
      }))

    return [...tasks, ...projects, ...habits, ...notes].slice(0, 20)
  }, [query, state])

  return { query, setQuery, results }
}
