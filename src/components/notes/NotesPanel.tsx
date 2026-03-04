import { useState, useEffect, useCallback, useRef } from 'react'
import { Plus, Search, FileText } from 'lucide-react'
import { NoteCard } from './NoteCard'
import { Button } from '../common/Button'
import { EmptyState } from '../common/EmptyState'
import { useNotes } from '../../hooks/useNotes'

export function NotesPanel() {
  const { notes, addNote, updateNote, deleteNote } = useNotes()
  const [activeId, setActiveId] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [editTitle, setEditTitle] = useState('')
  const [editContent, setEditContent] = useState('')
  const saveTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const prevNotesLen = useRef(notes.length)

  const activeNote = notes.find((n) => n.id === activeId) ?? null

  // Autosave
  const scheduleSave = useCallback(
    (title: string, content: string) => {
      if (!activeId) return
      if (saveTimer.current) clearTimeout(saveTimer.current)
      saveTimer.current = setTimeout(() => {
        const note = notes.find((n) => n.id === activeId)
        if (note) updateNote({ ...note, titulo: title, contenido: content })
      }, 600)
    },
    [activeId, notes, updateNote]
  )

  useEffect(() => {
    if (activeNote) {
      setEditTitle(activeNote.titulo)
      setEditContent(activeNote.contenido)
    }
  }, [activeId]) // eslint-disable-line react-hooks/exhaustive-deps

  const handleTitleChange = (v: string) => {
    setEditTitle(v)
    scheduleSave(v, editContent)
  }

  const handleContentChange = (v: string) => {
    setEditContent(v)
    scheduleSave(editTitle, v)
  }

  const handleNewNote = () => {
    prevNotesLen.current = notes.length
    addNote({ titulo: '', contenido: '' })
    // active selection happens in useEffect below
  }

  useEffect(() => {
    if (notes.length > prevNotesLen.current) {
      // A new note was added — select it (it's prepended to position 0)
      setActiveId(notes[0].id)
    } else if (notes.length > 0 && !activeId) {
      setActiveId(notes[0].id)
    }
    prevNotesLen.current = notes.length
  }, [notes])

  const filtered =
    searchQuery.trim()
      ? notes.filter(
          (n) =>
            n.titulo.toLowerCase().includes(searchQuery.toLowerCase()) ||
            n.contenido.toLowerCase().includes(searchQuery.toLowerCase())
        )
      : notes

  const inputCls =
    'w-full bg-transparent text-slate-900 dark:text-white placeholder:text-slate-400 outline-none'

  return (
    <div className="flex h-full min-h-[600px] bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm">
      {/* List panel */}
      <div className="w-64 shrink-0 flex flex-col border-r border-slate-100 dark:border-slate-800">
        {/* Header */}
        <div className="px-3 pt-3 pb-2 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              Notas ({notes.length})
            </span>
            <Button size="sm" icon={<Plus className="size-3.5" />} onClick={handleNewNote}>
              Nueva
            </Button>
          </div>
          <div className="flex items-center gap-2 px-2.5 py-1.5 bg-slate-100 dark:bg-slate-800 rounded-lg">
            <Search className="size-3.5 text-slate-400 shrink-0" />
            <input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar notas..."
              className="flex-1 text-xs bg-transparent text-slate-700 dark:text-white placeholder:text-slate-400 outline-none"
            />
          </div>
        </div>

        {/* Notes list */}
        <div className="flex-1 overflow-y-auto p-2 space-y-1">
          {filtered.length === 0 ? (
            <EmptyState icon={<FileText className="size-5" />} title="Sin notas" />
          ) : (
            filtered.map((n) => (
              <NoteCard
                key={n.id}
                note={n}
                isActive={n.id === activeId}
                onSelect={(note) => setActiveId(note.id)}
                onDelete={(id) => {
                  deleteNote(id)
                  if (activeId === id) setActiveId(notes.find((n) => n.id !== id)?.id ?? null)
                }}
              />
            ))
          )}
        </div>
      </div>

      {/* Editor panel */}
      <div className="flex-1 flex flex-col min-w-0">
        {activeNote ? (
          <>
            <div className="px-6 pt-5 pb-2 border-b border-slate-100 dark:border-slate-800">
              <input
                className={`${inputCls} text-lg font-semibold`}
                placeholder="Título de la nota..."
                value={editTitle}
                onChange={(e) => handleTitleChange(e.target.value)}
              />
            </div>
            <textarea
              className={`${inputCls} flex-1 px-6 py-4 text-sm leading-relaxed resize-none`}
              placeholder="Escribe aquí... Los cambios se guardan automáticamente."
              value={editContent}
              onChange={(e) => handleContentChange(e.target.value)}
            />
            <div className="px-6 py-2 border-t border-slate-100 dark:border-slate-800">
              <span className="text-xs text-slate-400 dark:text-slate-600">
                Autosave activo · {editContent.split(/\s+/).filter(Boolean).length} palabras
              </span>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center">
            <EmptyState
              icon={<FileText className="size-6" />}
              title="Selecciona o crea una nota"
              action={
                <Button icon={<Plus className="size-4" />} onClick={handleNewNote}>
                  Nueva nota
                </Button>
              }
            />
          </div>
        )}
      </div>
    </div>
  )
}
