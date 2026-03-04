import { useState } from 'react'
import { Menu, Search, Moon, Sun, Edit2, Check } from 'lucide-react'
import { useAppContext } from '../../store/AppContext'
import { SearchModal } from '../common/SearchModal'

interface HeaderProps {
  onMenuClick: () => void
  pageTitle: string
}

export function Header({ onMenuClick, pageTitle }: HeaderProps) {
  const { state, dispatch } = useAppContext()
  const [searchOpen, setSearchOpen] = useState(false)
  const [editingName, setEditingName] = useState(false)
  const [nameInput, setNameInput] = useState(state.userName)

  const saveName = () => {
    if (nameInput.trim()) {
      dispatch({ type: 'SET_USER_NAME', payload: nameInput.trim() })
    }
    setEditingName(false)
  }

  return (
    <>
      <header className="h-14 flex items-center justify-between px-4 border-b border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-950 shrink-0">
        {/* Left: hamburger + title */}
        <div className="flex items-center gap-3">
          <button
            className="lg:hidden p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500"
            onClick={onMenuClick}
          >
            <Menu className="size-5" />
          </button>
          <h1 className="text-base font-semibold text-slate-800 dark:text-white">{pageTitle}</h1>
        </div>

        {/* Right: search, name, dark mode */}
        <div className="flex items-center gap-2">
          {/* Search button */}
          <button
            onClick={() => setSearchOpen(true)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-400 text-xs transition-colors"
          >
            <Search className="size-3.5" />
            <span className="hidden sm:block">Buscar</span>
            <kbd className="hidden sm:block text-[10px] bg-slate-200 dark:bg-slate-700 px-1 rounded">⌘K</kbd>
          </button>

          {/* User name */}
          <div className="hidden sm:flex items-center gap-1.5">
            {editingName ? (
              <div className="flex items-center gap-1">
                <input
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && saveName()}
                  className="text-xs border border-brand-400 rounded px-2 py-1 bg-white dark:bg-slate-900 dark:text-white w-28 outline-none"
                  autoFocus
                />
                <button onClick={saveName} className="text-brand-500 hover:text-brand-700">
                  <Check className="size-3.5" />
                </button>
              </div>
            ) : (
              <button
                onClick={() => { setNameInput(state.userName); setEditingName(true) }}
                className="flex items-center gap-1 text-xs text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              >
                <span>{state.userName}</span>
                <Edit2 className="size-3" />
              </button>
            )}
          </div>

          {/* Dark mode toggle */}
          <button
            onClick={() => dispatch({ type: 'TOGGLE_DARK_MODE' })}
            className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400 transition-colors"
          >
            {state.darkMode ? <Sun className="size-4" /> : <Moon className="size-4" />}
          </button>
        </div>
      </header>

      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  )
}
