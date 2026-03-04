import type { StorageAdapter } from './storageAdapter'
import type { AppState } from '../types'

const KEY = 'panel_personal_state'

export const localStorageService: StorageAdapter = {
  async load(): Promise<Partial<AppState>> {
    try {
      const raw = localStorage.getItem(KEY)
      if (!raw) return {}
      return JSON.parse(raw) as Partial<AppState>
    } catch {
      return {}
    }
  },

  async save(state: AppState): Promise<void> {
    try {
      localStorage.setItem(KEY, JSON.stringify(state))
    } catch (err) {
      console.error('LocalStorage save error', err)
    }
  },
}
