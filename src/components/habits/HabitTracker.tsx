import { useState, useEffect } from 'react'
import type { Habit } from '../../types'
import { Button } from '../common/Button'
import { habitColors, generateId } from '../../utils/helpers'

interface HabitTrackerFormProps {
  initial?: Habit | null
  onSave: (habit: Habit) => void
  onCancel: () => void
}

export function HabitTrackerForm({ initial, onSave, onCancel }: HabitTrackerFormProps) {
  const [form, setForm] = useState({
    nombre: '',
    descripcion: '',
    color: habitColors[0],
  })

  useEffect(() => {
    if (initial) {
      setForm({ nombre: initial.nombre, descripcion: initial.descripcion, color: initial.color })
    }
  }, [initial])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.nombre.trim()) return
    onSave({
      ...form,
      id: initial?.id ?? generateId(),
      completados: initial?.completados ?? [],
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
          placeholder="Ej: Ejercicio, Lectura..."
          value={form.nombre}
          onChange={(e) => setForm((f) => ({ ...f, nombre: e.target.value }))}
          required
        />
      </div>

      <div>
        <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
          Descripción
        </label>
        <input
          className={inputCls}
          placeholder="Meta diaria opcional..."
          value={form.descripcion}
          onChange={(e) => setForm((f) => ({ ...f, descripcion: e.target.value }))}
        />
      </div>

      <div>
        <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-2">
          Color
        </label>
        <div className="flex gap-2 flex-wrap">
          {habitColors.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setForm((f) => ({ ...f, color: c }))}
              className={`size-7 rounded-full ${c} transition-all duration-150 ${
                form.color === c ? 'ring-2 ring-offset-2 ring-slate-400 dark:ring-offset-slate-900 scale-110' : 'opacity-70 hover:opacity-100'
              }`}
            />
          ))}
        </div>
      </div>

      <div className="flex gap-3 pt-2">
        <Button type="button" variant="secondary" className="flex-1" onClick={onCancel}>
          Cancelar
        </Button>
        <Button type="submit" className="flex-1">
          {initial ? 'Guardar cambios' : 'Crear hábito'}
        </Button>
      </div>
    </form>
  )
}
