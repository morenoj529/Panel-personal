// ─── Task ────────────────────────────────────────────────────────────────────
export type TaskPriority = 'alta' | 'media' | 'baja'
export type TaskStatus = 'pendiente' | 'enProgreso' | 'completado'

export interface Task {
  id: string
  titulo: string
  descripcion: string
  prioridad: TaskPriority
  fechaLimite: string        // ISO date string yyyy-MM-dd
  estado: TaskStatus
  proyectoId?: string
  createdAt: string
}

// ─── Project ─────────────────────────────────────────────────────────────────
export type ProjectStatus = 'activo' | 'pausado' | 'completado'

export interface Project {
  id: string
  nombre: string
  descripcion: string
  fechaInicio: string        // ISO date string
  estado: ProjectStatus
  createdAt: string
}

// ─── Habit ────────────────────────────────────────────────────────────────────
export interface Habit {
  id: string
  nombre: string
  descripcion: string
  color: string              // Tailwind color class e.g. "bg-violet-500"
  completados: string[]     // Array of ISO date strings yyyy-MM-dd
  createdAt: string
}

// ─── Note ─────────────────────────────────────────────────────────────────────
export interface Note {
  id: string
  titulo: string
  contenido: string
  updatedAt: string
  createdAt: string
}

// ─── App State ────────────────────────────────────────────────────────────────
export interface AppState {
  tasks: Task[]
  projects: Project[]
  habits: Habit[]
  notes: Note[]
  darkMode: boolean
  userName: string
}

// ─── Action types ─────────────────────────────────────────────────────────────
export type AppAction =
  | { type: 'SET_TASKS'; payload: Task[] }
  | { type: 'ADD_TASK'; payload: Task }
  | { type: 'UPDATE_TASK'; payload: Task }
  | { type: 'DELETE_TASK'; payload: string }
  | { type: 'SET_PROJECTS'; payload: Project[] }
  | { type: 'ADD_PROJECT'; payload: Project }
  | { type: 'UPDATE_PROJECT'; payload: Project }
  | { type: 'DELETE_PROJECT'; payload: string }
  | { type: 'SET_HABITS'; payload: Habit[] }
  | { type: 'ADD_HABIT'; payload: Habit }
  | { type: 'UPDATE_HABIT'; payload: Habit }
  | { type: 'DELETE_HABIT'; payload: string }
  | { type: 'TOGGLE_HABIT_DAY'; payload: { id: string; date: string } }
  | { type: 'SET_NOTES'; payload: Note[] }
  | { type: 'ADD_NOTE'; payload: Note }
  | { type: 'UPDATE_NOTE'; payload: Note }
  | { type: 'DELETE_NOTE'; payload: string }
  | { type: 'TOGGLE_DARK_MODE' }
  | { type: 'SET_USER_NAME'; payload: string }
  | { type: 'LOAD_STATE'; payload: AppState }
