import { useState } from 'react'
import type { Habit } from '../types'
import { Plus, Zap } from 'lucide-react'
import { Button } from '../components/common/Button'
import { Modal } from '../components/common/Modal'
import { HabitCard } from '../components/habits/HabitCard'
import { HabitTrackerForm } from '../components/habits/HabitTracker'
import { EmptyState } from '../components/common/EmptyState'
import { useHabits } from '../hooks/useHabits'

export function Habits() {
  const { habits, addHabit, updateHabit, deleteHabit, toggleDay, isCompletedToday, weeklyProgress, weekDays } = useHabits()
  const [isFormOpen, setFormOpen] = useState(false)
  const [editingHabit, setEditingHabit] = useState<Habit | null>(null)

  const handleSave = (habit: Habit) => {
    if (editingHabit) updateHabit(habit)
    else addHabit(habit)
    setFormOpen(false)
    setEditingHabit(null)
  }

  const doneToday = habits.filter(isCompletedToday).length

  return (
    <div className="max-w-4xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
        <div>
          <h1 className="text-lg font-bold text-slate-900 dark:text-white">Hábitos</h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {doneToday}/{habits.length} completados hoy
          </p>
        </div>
        <Button
          icon={<Plus className="size-4" />}
          onClick={() => { setEditingHabit(null); setFormOpen(true) }}
        >
          Nuevo hábito
        </Button>
      </div>

      {habits.length === 0 ? (
        <EmptyState
          icon={<Zap className="size-6" />}
          title="Sin hábitos"
          description="Construye rutinas diarias saludables"
          action={
            <Button icon={<Plus className="size-4" />} onClick={() => setFormOpen(true)}>
              Crear hábito
            </Button>
          }
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {habits.map((habit) => (
            <HabitCard
              key={habit.id}
              habit={habit}
              weekDays={weekDays}
              isCompletedToday={isCompletedToday(habit)}
              weeklyProgress={weeklyProgress(habit)}
              onToggleDay={toggleDay}
              onEdit={(h) => { setEditingHabit(h); setFormOpen(true) }}
              onDelete={deleteHabit}
            />
          ))}
        </div>
      )}

      <Modal
        isOpen={isFormOpen}
        onClose={() => { setFormOpen(false); setEditingHabit(null) }}
        title={editingHabit ? 'Editar hábito' : 'Nuevo hábito'}
        size="sm"
      >
        <HabitTrackerForm
          initial={editingHabit}
          onSave={handleSave}
          onCancel={() => { setFormOpen(false); setEditingHabit(null) }}
        />
      </Modal>
    </div>
  )
}
