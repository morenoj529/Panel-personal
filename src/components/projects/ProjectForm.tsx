import { useState, useEffect } from 'react'
import type { Project, ProjectStatus } from '../../types'
import { Button } from '../common/Button'
import { generateId } from '../../utils/helpers'
import { today } from '../../utils/dates'

interface ProjectFormProps {
  initial?: Project | null
  onSave: (project: Project) => void
  onCancel: () => void
}

const defaultProject = (): Omit<Project, 'id' | 'createdAt'> => ({
  nombre: '',
  descripcion: '',
  fechaInicio: today(),
  estado: 'activo',
})

export function ProjectForm({ initial, onSave, onCancel }: ProjectFormProps) {
  const [form, setForm] = useState(defaultProject())

  useEffect(() => {
    if (initial) {
      const { id: _id, createdAt: _c, ...rest } = initial
      setForm(rest)
    }
  }, [initial])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.nombre.trim()) return
    onSave({
      ...form,
      id: initial?.id ?? generateId(),
      createdAt: initial?.createdAt ?? new Date().toISOString(),
    })
  }

  const inputCls =
    'w-full text-sm border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2 bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-500 transition'

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div>
        <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
          Nombre <span className="text-red-400">*</span>
        </label>
        <input
          className={inputCls}
          placeholder="Nombre del proyecto..."
          value={form.nombre}
          onChange={(e) => setForm((f) => ({ ...f, nombre: e.target.value }))}
          required
        />
      </div>

      <div>
        <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
          Descripción
        </label>
        <textarea
          className={`${inputCls} resize-none`}
          rows={3}
          placeholder="¿De qué trata este proyecto?"
          value={form.descripcion}
          onChange={(e) => setForm((f) => ({ ...f, descripcion: e.target.value }))}
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
            Fecha de inicio
          </label>
          <input
            type="date"
            className={inputCls}
            value={form.fechaInicio}
            onChange={(e) => setForm((f) => ({ ...f, fechaInicio: e.target.value }))}
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
            Estado
          </label>
          <select
            className={inputCls}
            value={form.estado}
            onChange={(e) => setForm((f) => ({ ...f, estado: e.target.value as ProjectStatus }))}
          >
            <option value="activo">Activo</option>
            <option value="pausado">Pausado</option>
            <option value="completado">Completado</option>
          </select>
        </div>
      </div>

      <div className="flex gap-3 pt-2">
        <Button type="button" variant="secondary" className="flex-1" onClick={onCancel}>
          Cancelar
        </Button>
        <Button type="submit" className="flex-1">
          {initial ? 'Guardar cambios' : 'Crear proyecto'}
        </Button>
      </div>
    </form>
  )
}
