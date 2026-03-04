import type { AppState } from '../types'
import { today } from './dates'
import { generateId } from './helpers'

const t = today()
const yesterday = new Date()
yesterday.setDate(yesterday.getDate() - 1)
const yDay = yesterday.toISOString().slice(0, 10)
const twoDaysAgo = new Date()
twoDaysAgo.setDate(twoDaysAgo.getDate() - 2)
const twoDays = twoDaysAgo.toISOString().slice(0, 10)

const p1Id = generateId()
const p2Id = generateId()

export const seedState: AppState = {
  darkMode: false,
  userName: 'Usuario',
  projects: [
    {
      id: p1Id,
      nombre: 'Rediseño Web',
      descripcion: 'Modernizar la landing page con nuevo branding',
      fechaInicio: '2026-02-01',
      estado: 'activo',
      createdAt: '2026-02-01T10:00:00.000Z',
    },
    {
      id: p2Id,
      nombre: 'App Móvil v2',
      descripcion: 'Segunda versión de la app con Flutter',
      fechaInicio: '2026-01-15',
      estado: 'activo',
      createdAt: '2026-01-15T09:00:00.000Z',
    },
    {
      id: generateId(),
      nombre: 'Migración Base de Datos',
      descripcion: 'Migrar de MySQL a PostgreSQL',
      fechaInicio: '2025-12-01',
      estado: 'completado',
      createdAt: '2025-12-01T08:00:00.000Z',
    },
  ],
  tasks: [
    {
      id: generateId(),
      titulo: 'Diseñar wireframes',
      descripcion: 'Crear wireframes de las 5 pantallas principales en Figma',
      prioridad: 'alta',
      fechaLimite: t,
      estado: 'enProgreso',
      proyectoId: p1Id,
      createdAt: '2026-02-10T10:00:00.000Z',
    },
    {
      id: generateId(),
      titulo: 'Configurar servidor staging',
      descripcion: 'Levantar entorno de staging en AWS EC2',
      prioridad: 'media',
      fechaLimite: t,
      estado: 'pendiente',
      proyectoId: p1Id,
      createdAt: '2026-02-11T10:00:00.000Z',
    },
    {
      id: generateId(),
      titulo: 'Implementar autenticación',
      descripcion: 'Integrar Firebase Auth con magic link',
      prioridad: 'alta',
      fechaLimite: t,
      estado: 'pendiente',
      proyectoId: p2Id,
      createdAt: '2026-02-12T10:00:00.000Z',
    },
    {
      id: generateId(),
      titulo: 'Revisión de código PR #42',
      descripcion: 'Revisar pull request del equipo frontend',
      prioridad: 'media',
      fechaLimite: t,
      estado: 'completado',
      proyectoId: p2Id,
      createdAt: '2026-02-13T10:00:00.000Z',
    },
    {
      id: generateId(),
      titulo: 'Actualizar documentación API',
      descripcion: 'Agregar endpoints nuevos al Swagger',
      prioridad: 'baja',
      fechaLimite: '2026-03-10',
      estado: 'pendiente',
      createdAt: '2026-02-14T10:00:00.000Z',
    },
    {
      id: generateId(),
      titulo: 'Escribir tests unitarios',
      descripcion: 'Cubrir handlers principales con Jest',
      prioridad: 'media',
      fechaLimite: '2026-03-15',
      estado: 'pendiente',
      proyectoId: p1Id,
      createdAt: '2026-02-15T10:00:00.000Z',
    },
  ],
  habits: [
    {
      id: generateId(),
      nombre: 'Ejercicio',
      descripcion: '30 minutos de actividad física',
      color: 'bg-emerald-500',
      completados: [t, yDay, twoDays],
      createdAt: '2026-01-01T00:00:00.000Z',
    },
    {
      id: generateId(),
      nombre: 'Lectura',
      descripcion: 'Leer al menos 20 páginas',
      color: 'bg-violet-500',
      completados: [t, yDay],
      createdAt: '2026-01-01T00:00:00.000Z',
    },
    {
      id: generateId(),
      nombre: 'Meditación',
      descripcion: '10 minutos de meditación',
      color: 'bg-blue-500',
      completados: [yDay, twoDays],
      createdAt: '2026-01-10T00:00:00.000Z',
    },
    {
      id: generateId(),
      nombre: 'Agua',
      descripcion: 'Tomar 2 litros de agua',
      color: 'bg-cyan-500',
      completados: [t],
      createdAt: '2026-02-01T00:00:00.000Z',
    },
  ],
  notes: [
    {
      id: generateId(),
      titulo: 'Ideas para el sprint',
      contenido:
        'Revisar backlog con el equipo.\n- Priorizar feature de notificaciones\n- Reducir deuda técnica en módulo de pagos\n- Planning el lunes 09:00',
      updatedAt: new Date().toISOString(),
      createdAt: '2026-02-20T10:00:00.000Z',
    },
    {
      id: generateId(),
      titulo: 'Libros pendientes',
      contenido:
        '1. The Pragmatic Programmer\n2. Clean Architecture\n3. Designing Data-Intensive Applications\n4. Shape Up (Basecamp)',
      updatedAt: new Date().toISOString(),
      createdAt: '2026-02-15T10:00:00.000Z',
    },
    {
      id: generateId(),
      titulo: 'Recursos de diseño',
      contenido:
        'Figma: figma.com/team/...\nIconos: lucide.dev\nFonts: Inter, Geist\nColores referencia: Linear blue #5b6eff',
      updatedAt: new Date().toISOString(),
      createdAt: '2026-02-10T10:00:00.000Z',
    },
  ],
}
