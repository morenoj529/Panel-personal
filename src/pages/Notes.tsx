import { NotesPanel } from '../components/notes/NotesPanel'

export function Notes() {
  return (
    <div className="h-full flex flex-col gap-4">
      <div>
        <h1 className="text-lg font-bold text-slate-900 dark:text-white">Notas</h1>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Capturas rápidas con autosave automático
        </p>
      </div>
      <div className="flex-1 min-h-0">
        <NotesPanel />
      </div>
    </div>
  )
}
