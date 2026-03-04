import type { AppState } from '../types'

// ─── StorageAdapter interface ─────────────────────────────────────────────────
// Swap the implementation (localStorage ↔ Supabase) without touching the store.
export interface StorageAdapter {
  load(): Promise<Partial<AppState>>
  save(state: AppState): Promise<void>
}
