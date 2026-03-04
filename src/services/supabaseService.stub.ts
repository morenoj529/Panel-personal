// ─── Supabase stub ────────────────────────────────────────────────────────────
// Replace this stub with real Supabase calls when migrating from MVP.
// Steps to activate:
//   1. npm install @supabase/supabase-js
//   2. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to .env
//   3. Implement load/save using supabase.from(...).select/upsert
//   4. Replace localStorageService with supabaseService in AppContext.tsx
import type { StorageAdapter } from './storageAdapter'
import type { AppState } from '../types'

export const supabaseService: StorageAdapter = {
  async load(): Promise<Partial<AppState>> {
    // TODO: const { data } = await supabase.from('app_state').select('*').single()
    throw new Error('Supabase not configured yet. Use localStorageService.')
  },

  async save(_state: AppState): Promise<void> {
    // TODO: await supabase.from('app_state').upsert({ user_id, ...state })
    throw new Error('Supabase not configured yet. Use localStorageService.')
  },
}
