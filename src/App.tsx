import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { MainLayout } from '@/components/layout'
import {
  Dashboard,
  Projects,
  Research,
  Ideas,
  Mindmap,
  Scoring,
  Experiments,
  PRD,
  Handoff,
  Templates,
  Settings,
} from '@/pages'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="projects" element={<Projects />} />
          <Route path="research" element={<Research />} />
          <Route path="ideas" element={<Ideas />} />
          <Route path="mindmap" element={<Mindmap />} />
          <Route path="scoring" element={<Scoring />} />
          <Route path="experiments" element={<Experiments />} />
          <Route path="prd" element={<PRD />} />
          <Route path="handoff" element={<Handoff />} />
          <Route path="templates" element={<Templates />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
