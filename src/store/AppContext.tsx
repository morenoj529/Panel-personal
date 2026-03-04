import React, {
  createContext,
  useContext,
  useReducer,
  useEffect,
  type ReactNode,
} from 'react'
import type { AppState, AppAction } from '../types'
import { localStorageService } from '../services/localStorageService'
import { seedState } from '../utils/seed'

// ─── Reducer ──────────────────────────────────────────────────────────────────
function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'LOAD_STATE':
      return { ...action.payload }

    // Tasks
    case 'SET_TASKS':
      return { ...state, tasks: action.payload }
    case 'ADD_TASK':
      return { ...state, tasks: [action.payload, ...state.tasks] }
    case 'UPDATE_TASK':
      return {
        ...state,
        tasks: state.tasks.map((t) =>
          t.id === action.payload.id ? action.payload : t
        ),
      }
    case 'DELETE_TASK':
      return { ...state, tasks: state.tasks.filter((t) => t.id !== action.payload) }

    // Projects
    case 'SET_PROJECTS':
      return { ...state, projects: action.payload }
    case 'ADD_PROJECT':
      return { ...state, projects: [action.payload, ...state.projects] }
    case 'UPDATE_PROJECT':
      return {
        ...state,
        projects: state.projects.map((p) =>
          p.id === action.payload.id ? action.payload : p
        ),
      }
    case 'DELETE_PROJECT':
      return {
        ...state,
        projects: state.projects.filter((p) => p.id !== action.payload),
      }

    // Habits
    case 'SET_HABITS':
      return { ...state, habits: action.payload }
    case 'ADD_HABIT':
      return { ...state, habits: [action.payload, ...state.habits] }
    case 'UPDATE_HABIT':
      return {
        ...state,
        habits: state.habits.map((h) =>
          h.id === action.payload.id ? action.payload : h
        ),
      }
    case 'DELETE_HABIT':
      return {
        ...state,
        habits: state.habits.filter((h) => h.id !== action.payload),
      }
    case 'TOGGLE_HABIT_DAY': {
      const { id, date } = action.payload
      return {
        ...state,
        habits: state.habits.map((h) => {
          if (h.id !== id) return h
          const already = h.completados.includes(date)
          return {
            ...h,
            completados: already
              ? h.completados.filter((d) => d !== date)
              : [...h.completados, date],
          }
        }),
      }
    }

    // Notes
    case 'SET_NOTES':
      return { ...state, notes: action.payload }
    case 'ADD_NOTE':
      return { ...state, notes: [action.payload, ...state.notes] }
    case 'UPDATE_NOTE':
      return {
        ...state,
        notes: state.notes.map((n) =>
          n.id === action.payload.id ? action.payload : n
        ),
      }
    case 'DELETE_NOTE':
      return { ...state, notes: state.notes.filter((n) => n.id !== action.payload) }

    // UI
    case 'TOGGLE_DARK_MODE':
      return { ...state, darkMode: !state.darkMode }
    case 'SET_USER_NAME':
      return { ...state, userName: action.payload }

    default:
      return state
  }
}

// ─── Context ──────────────────────────────────────────────────────────────────
interface AppContextType {
  state: AppState
  dispatch: React.Dispatch<AppAction>
}

const AppContext = createContext<AppContextType | undefined>(undefined)

// ─── Provider ─────────────────────────────────────────────────────────────────
const initialState: AppState = {
  tasks: [],
  projects: [],
  habits: [],
  notes: [],
  darkMode: false,
  userName: 'Usuario',
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState)

  // Load persisted state on mount
  useEffect(() => {
    localStorageService.load().then((saved) => {
      const s = saved as Partial<AppState>
      const hasData =
        (Array.isArray(s.tasks) && s.tasks.length > 0) ||
        (Array.isArray(s.projects) && s.projects.length > 0)

      if (hasData) {
        dispatch({
          type: 'LOAD_STATE',
          payload: { ...initialState, ...saved } as AppState,
        })
      } else {
        // First run: load seed data
        dispatch({ type: 'LOAD_STATE', payload: seedState })
      }
    })
  }, [])

  // Persist on every state change
  useEffect(() => {
    if (state.tasks.length > 0 || state.projects.length > 0) {
      localStorageService.save(state)
    }
  }, [state])

  // Apply dark mode class on <html>
  useEffect(() => {
    if (state.darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [state.darkMode])

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  )
}

// ─── Hook ─────────────────────────────────────────────────────────────────────
export function useAppContext() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useAppContext must be used inside AppProvider')
  return ctx
}
