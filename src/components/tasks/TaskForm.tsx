import { useState, useEffect } from 'react'
import type { Task, TaskPriority, TaskStatus, Project } from '../../types'
import { Button } from '../common/Button'
import { generateId } from '../../utils/helpers'
import { today } from '../../utils/dates'
import { DateSelector } from '../DateSelector'

interface TaskFormProps {
  initial?: Task | null
  projects: Project[]
  onSave: (task: Task) => void
  onCancel: () => void
}

const defaultTask = (): Omit<Task, 'id' | 'createdAt'> => ({
  titulo: '',
  descripcion: '',
  prioridad: 'media',
  fechaLimite: today(),
  estado: 'pendiente',
  proyectoId: undefined,
})

export function TaskForm({ initial, projects, onSave, onCancel }: TaskFormProps) {
  const [form, setForm] = useState(defaultTask())

  useEffect(() => {
    if (initial) {
      const { id: _id, createdAt: _c, ...rest } = initial
      setForm(rest)
    }
  }, [initial])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.titulo.trim()) return
    onSave({
      ...form,
      id: initial?.id ?? generateId(),
      createdAt: initial?.createdAt ?? new Date().toISOString(),
    })
  }

  const field = (
    label: string,
    children: React.ReactNode,
    required = false
  ) => (
    <div>
      <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
        {label} {required && <span className="text-red-400">*</span>}
      </label>
      {children}
    </div>
  )

  const inputCls =
    'w-full text-sm border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2 bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-500 transition'

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      {field(
        'Título',
        <input
          className={inputCls}
          placeholder="Nombre de la tarea..."
          value={form.titulo}
          onChange={(e) => setForm((f) => ({ ...f, titulo: e.target.value }))}
          required
        />,
        true
      )}

      {field(
        'Descripción',
        <textarea
          className={`${inputCls} resize-none`}
          rows={2}
          placeholder="Detalles opcionales..."
          value={form.descripcion}
          onChange={(e) => setForm((f) => ({ ...f, descripcion: e.target.value }))}
        />
      )}

      <div className="grid grid-cols-2 gap-3">
        {field(
          'Prioridad',
          <select
            className={inputCls}
            value={form.prioridad}
            onChange={(e) => setForm((f) => ({ ...f, prioridad: e.target.value as TaskPriority }))}
          >
            <option value="alta">🔴 Alta</option>
            <option value="media">🟡 Media</option>
            <option value="baja">🟢 Baja</option>
          </select>
        )}

        {field(
          'Estado',
          <select
            className={inputCls}
            value={form.estado}
            onChange={(e) => setForm((f) => ({ ...f, estado: e.target.value as TaskStatus }))}
          >
            <option value="pendiente">Pendiente</option>
            <option value="enProgreso">En Progreso</option>
            <option value="completado">Completado</option>
          </select>
        )}
      </div>

      <div className="grid grid-cols-2 gap-3">
        {field(
          'Fecha límite',
          <DateSelector
            className={inputCls}
            value={form.fechaLimite}
            min={today()}
            onChange={(value) => setForm((f) => ({ ...f, fechaLimite: value }))}
          />
        )}

        {field(
          'Proyecto',
          <select
            className={inputCls}
            value={form.proyectoId ?? ''}
            onChange={(e) =>
              setForm((f) => ({ ...f, proyectoId: e.target.value || undefined }))
            }
          >
            <option value="">Sin proyecto</option>
            {projects.map((p) => (
              <option key={p.id} value={p.id}>
                {p.nombre}
              </option>
            ))}
          </select>
        )}
      </div>

      <div className="flex gap-3 pt-2">
        <Button type="button" variant="secondary" className="flex-1" onClick={onCancel}>
          Cancelar
        </Button>
        <Button type="submit" className="flex-1">
          {initial ? 'Guardar cambios' : 'Crear tarea'}
        </Button>
      </div>
    </form>
  )
}
