import { useState } from 'react'
import type { Project } from '../types'
import { Plus, FolderOpen } from 'lucide-react'
import { Button } from '../components/common/Button'
import { Modal } from '../components/common/Modal'
import { ProjectCard } from '../components/projects/ProjectCard'
import { ProjectForm } from '../components/projects/ProjectForm'
import { EmptyState } from '../components/common/EmptyState'
import { useProjects } from '../hooks/useProjects'
import { useTasks } from '../hooks/useTasks'

type FilterStatus = 'todos' | 'activo' | 'pausado' | 'completado'

export function Projects() {
  const { projects, addProject, updateProject, deleteProject } = useProjects()
  const { tasks } = useTasks()
  const [isFormOpen, setFormOpen] = useState(false)
  const [editingProject, setEditingProject] = useState<Project | null>(null)
  const [filter, setFilter] = useState<FilterStatus>('todos')

  const filtered =
    filter === 'todos' ? projects : projects.filter((p) => p.estado === filter)

  const handleSave = (project: Project) => {
    if (editingProject) updateProject(project)
    else addProject(project)
    setFormOpen(false)
    setEditingProject(null)
  }

  const filterLabels: { id: FilterStatus; label: string }[] = [
    { id: 'todos', label: 'Todos' },
    { id: 'activo', label: 'Activos' },
    { id: 'pausado', label: 'Pausados' },
    { id: 'completado', label: 'Completados' },
  ]

  return (
    <div className="max-w-5xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
        <div>
          <h1 className="text-lg font-bold text-slate-900 dark:text-white">Proyectos</h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {projects.filter((p) => p.estado === 'activo').length} activos · {projects.length} total
          </p>
        </div>
        <Button
          icon={<Plus className="size-4" />}
          onClick={() => { setEditingProject(null); setFormOpen(true) }}
        >
          Nuevo proyecto
        </Button>
      </div>

      {/* Filter tabs */}
      <div className="flex bg-slate-100 dark:bg-slate-800 rounded-lg p-0.5 gap-0.5 w-fit mb-5">
        {filterLabels.map(({ id, label }) => (
          <button
            key={id}
            onClick={() => setFilter(id)}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all ${
              filter === id
                ? 'bg-white dark:bg-slate-700 text-slate-800 dark:text-white shadow-sm'
                : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={<FolderOpen className="size-6" />}
          title="Sin proyectos"
          description="Organiza tu trabajo creando un proyecto"
          action={
            <Button icon={<Plus className="size-4" />} onClick={() => setFormOpen(true)}>
              Nuevo proyecto
            </Button>
          }
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              tasks={tasks}
              onEdit={(p) => { setEditingProject(p); setFormOpen(true) }}
              onDelete={deleteProject}
            />
          ))}
        </div>
      )}

      <Modal
        isOpen={isFormOpen}
        onClose={() => { setFormOpen(false); setEditingProject(null) }}
        title={editingProject ? 'Editar proyecto' : 'Nuevo proyecto'}
      >
        <ProjectForm
          initial={editingProject}
          onSave={handleSave}
          onCancel={() => { setFormOpen(false); setEditingProject(null) }}
        />
      </Modal>
    </div>
  )
}
