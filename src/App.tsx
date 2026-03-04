import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AppProvider } from './store/AppContext'
import { Layout } from './components/layout/Layout'
import { Dashboard } from './pages/Dashboard'
import { Tasks } from './pages/Tasks'
import { Projects } from './pages/Projects'
import { Habits } from './pages/Habits'
import { Notes } from './pages/Notes'

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/tareas" element={<Tasks />} />
            <Route path="/proyectos" element={<Projects />} />
            <Route path="/habitos" element={<Habits />} />
            <Route path="/notas" element={<Notes />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </AppProvider>
  )
}
