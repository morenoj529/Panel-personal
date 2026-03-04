# Panel Personal — Dashboard Personal

Una app tipo Notion ligero para organizar **tareas, proyectos, hábitos y notas**.

## Stack
- React 18 + Vite 5
- TypeScript
- TailwindCSS 3 (modo oscuro, animaciones)
- React Router v6
- date-fns
- Lucide React
- Persistencia: LocalStorage (MVP, fácil migrar a Supabase)

## Arrancar en local

```bash
# 1. Instalar dependencias
npm install

# 2. Iniciar servidor de desarrollo
npm run dev
```

Abre **http://localhost:5173**

## Build producción
```bash
npm run build
npm run preview
```

## Deploy (Vercel / Netlify)
El build genera `dist/`. Configura la raíz del proyecto apuntando a `c:\dev\panel-personal` y el comando de build es `npm run build`.

## Estructura
```
src/
  components/
    layout/       Sidebar, Header, Layout
    common/       Button, Modal, ConfirmDialog, SearchModal, Badge, EmptyState
    tasks/        TaskCard, TaskForm, KanbanBoard
    projects/     ProjectCard, ProjectForm
    habits/       HabitCard, HabitTracker (form)
    notes/        NoteCard, NotesPanel
    dashboard/    ClockWidget, TodayTasks, HabitsProgress, ActiveProjects, QuickNotes
  pages/          Dashboard, Tasks, Projects, Habits, Notes
  hooks/          useTasks, useProjects, useHabits, useNotes, useSearch
  store/          AppContext (Context + useReducer)
  services/       storageAdapter (interface), localStorageService, supabaseService.stub
  utils/          dates, helpers, seed
  types/          index.ts
```

## Migrar a Supabase
1. `npm install @supabase/supabase-js`
2. Añadir `.env` con `VITE_SUPABASE_URL` y `VITE_SUPABASE_ANON_KEY`
3. Implementar `supabaseService.stub.ts` con queries reales
4. En `AppContext.tsx`, cambiar `localStorageService` por `supabaseService`

---

## ✅ Checklist de pruebas manuales

### Dashboard
1. [ ] El reloj muestra hora en tiempo real y saludo según hora del día
2. [ ] El calendario semanal muestra los 7 días con contadores de tareas

### Tareas
3. [ ] Crear tarea con todos los campos (título, descripción, prioridad, fecha, proyecto)
4. [ ] Editar tarea existente desde el icono lápiz (hover)
5. [ ] Eliminar tarea — aparece diálogo de confirmación antes de borrar
6. [ ] Completar tarea con clic en el círculo — cambia estado y appearance
7. [ ] Filtrar por "En progreso" muestra solo esas tareas
8. [ ] Cambiar vista a Kanban — 3 columnas con drag visual correcto
9. [ ] Ordenar por fecha límite funciona correctamente

### Proyectos
10. [ ] Crear proyecto, la barra de progreso muestra 0%
11. [ ] Asignar tareas a proyecto, el % sube al completar tareas

### Hábitos
12. [ ] Marcar hábito como completado hoy — botón se colorea
13. [ ] Racha (streak) aumenta con días consecutivos
14. [ ] Barra de progreso semanal refleja días marcados

### Notas
15. [ ] Escribir en nota — título y contenido se guardan solos (autosave ~600ms)
16. [ ] Buscar nota por contenido en el panel izquierdo

### General
17. [ ] Buscador global (⌘K / Ctrl+K) encuentra tareas, proyectos, hábitos y notas
18. [ ] Modo oscuro funciona y persiste tras recargar
19. [ ] Nombre de usuario editable en el header persiste
20. [ ] Al recargar la página, todo el estado se restaura desde LocalStorage
