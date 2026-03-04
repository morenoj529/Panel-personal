import { useState } from 'react'
import type { Task, TaskStatus } from '../types'
import { Plus, List, Columns, ArrowUpDown } from 'lucide-react'
import { Button } from '../components/common/Button'
import { Modal } from '../components/common/Modal'
import { TaskCard } from '../components/tasks/TaskCard'
import { TaskForm } from '../components/tasks/TaskForm'
import { KanbanBoard } from '../components/tasks/KanbanBoard'
import { EmptyState } from '../components/common/EmptyState'
import { useTasks } from '../hooks/useTasks'
import { useProjects } from '../hooks/useProjects'
import { priorityOrder } from '../utils/helpers'
import { CheckSquare } from 'lucide-react'
import { matchesTaskDateFilter, type TaskDateFilter } from '../utils/dates'

type ViewMode = 'lista' | 'kanban'
type FilterStatus = 'todas' | TaskStatus
type SortBy = 'prioridad' | 'fecha' | 'titulo'

export function Tasks() {
  const { tasks, addTask, updateTask, deleteTask, setStatus } = useTasks()
  const { projects } = useProjects()
  const [isFormOpen, setFormOpen] = useState(false)
  const [editingTask, setEditingTask] = useState<Task | null>(null)
  const [view, setView] = useState<ViewMode>('lista')
  const [filterStatus, setFilterStatus] = useState<FilterStatus>('todas')
  const [dateFilter, setDateFilter] = useState<TaskDateFilter>('todas')
  const [sortBy, setSortBy] = useState<SortBy>('prioridad')

  const filtered = tasks
    .filter((t) => filterStatus === 'todas' || t.estado === filterStatus)
    .filter((t) => matchesTaskDateFilter(t.fechaLimite, dateFilter))
    .sort((a, b) => {
      if (sortBy === 'prioridad') return priorityOrder[a.prioridad] - priorityOrder[b.prioridad]
      if (sortBy === 'fecha') return a.fechaLimite.localeCompare(b.fechaLimite)
      return a.titulo.localeCompare(b.titulo)
    })

  const handleSave = (task: Task) => {
    if (editingTask) updateTask(task)
    else addTask(task)
    setFormOpen(false)
    setEditingTask(null)
  }

  const handleEdit = (task: Task) => {
    setEditingTask(task)
    setFormOpen(true)
  }

  const handleToggleStatus = (id: string) => {
    const task = tasks.find((t) => t.id === id)
    if (!task) return
    const next: TaskStatus =
      task.estado === 'pendiente'
        ? 'enProgreso'
        : task.estado === 'enProgreso'
        ? 'completado'
        : 'pendiente'
    setStatus(id, next)
  }

  const filterLabels: { id: FilterStatus; label: string }[] = [
    { id: 'todas', label: 'Todas' },
    { id: 'pendiente', label: 'Pendiente' },
    { id: 'enProgreso', label: 'En progreso' },
    { id: 'completado', label: 'Completado' },
  ]

  const dateFilterLabels: { id: TaskDateFilter; label: string }[] = [
    { id: 'hoy', label: 'Hoy' },
    { id: 'manana', label: 'Mañana' },
    { id: 'estaSemana', label: 'Esta semana' },
    { id: 'proximaSemana', label: 'Próxima semana' },
    { id: 'todas', label: 'Todas' },
  ]

  const completed = tasks.filter((t) => t.estado === 'completado').length

  return (
    <div className="max-w-5xl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
        <div>
          <h1 className="text-lg font-bold text-slate-900 dark:text-white">Tareas</h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {completed} de {tasks.length} completadas
          </p>
        </div>
        <Button
          icon={<Plus className="size-4" />}
          onClick={() => { setEditingTask(null); setFormOpen(true) }}
        >
          Nueva tarea
        </Button>
      </div>

      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-2 mb-4">
        {/* Status filters */}
        <div className="flex bg-slate-100 dark:bg-slate-800 rounded-lg p-0.5 gap-0.5">
          {filterLabels.map(({ id, label }) => (
            <button
              key={id}
              onClick={() => setFilterStatus(id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all ${
                filterStatus === id
                  ? 'bg-white dark:bg-slate-700 text-slate-800 dark:text-white shadow-sm'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Sort */}
        <div className="flex items-center gap-1.5 ml-auto">
          <ArrowUpDown className="size-3.5 text-slate-400" />
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortBy)}
            className="text-xs border border-slate-200 dark:border-slate-700 rounded-lg px-2 py-1.5 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 outline-none"
          >
            <option value="prioridad">Prioridad</option>
            <option value="fecha">Fecha límite</option>
            <option value="titulo">Título</option>
          </select>

          {/* View toggle */}
          <div className="flex bg-slate-100 dark:bg-slate-800 rounded-lg p-0.5">
            <button
              onClick={() => setView('lista')}
              className={`p-1.5 rounded-md transition-all ${view === 'lista' ? 'bg-white dark:bg-slate-700 shadow-sm' : ''}`}
            >
              <List className="size-3.5 text-slate-500" />
            </button>
            <button
              onClick={() => setView('kanban')}
              className={`p-1.5 rounded-md transition-all ${view === 'kanban' ? 'bg-white dark:bg-slate-700 shadow-sm' : ''}`}
            >
              <Columns className="size-3.5 text-slate-500" />
            </button>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2 mb-4">
        {/* Date filters */}
        <div className="flex bg-slate-100 dark:bg-slate-800 rounded-lg p-0.5 gap-0.5">
          {dateFilterLabels.map(({ id, label }) => (
            <button
              key={id}
              onClick={() => setDateFilter(id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all ${
                dateFilter === id
                  ? 'bg-white dark:bg-slate-700 text-slate-800 dark:text-white shadow-sm'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      {view === 'lista' ? (
        filtered.length === 0 ? (
          <EmptyState
            icon={<CheckSquare className="size-6" />}
            title="Sin tareas"
            description="Crea tu primera tarea para empezar"
            action={
              <Button icon={<Plus className="size-4" />} onClick={() => setFormOpen(true)}>
                Nueva tarea
              </Button>
            }
          />
        ) : (
          <div className="flex flex-col gap-2">
            {filtered.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                projects={projects}
                onEdit={handleEdit}
                onDelete={deleteTask}
                onToggleStatus={handleToggleStatus}
              />
            ))}
          </div>
        )
      ) : (
        <KanbanBoard
          tasks={filtered}
          projects={projects}
          onEdit={handleEdit}
          onDelete={deleteTask}
          onStatusChange={setStatus}
        />
      )}

      {/* Form modal */}
      <Modal
        isOpen={isFormOpen}
        onClose={() => { setFormOpen(false); setEditingTask(null) }}
        title={editingTask ? 'Editar tarea' : 'Nueva tarea'}
      >
        <TaskForm
          initial={editingTask}
          projects={projects}
          onSave={handleSave}
          onCancel={() => { setFormOpen(false); setEditingTask(null) }}
        />
      </Modal>
    </div>
  )
}
