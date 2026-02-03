import { Routes, Route, Navigate } from 'react-router-dom'
import Home from '../pages/Home.jsx'
import About from '../pages/About.jsx'
import SeriesListPage from '../pages/SeriesListPage.jsx'
import SeriesFormPage from '../pages/SeriesFormPage.jsx'

export default function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/sobre" element={<About />} />
      <Route path="/series" element={<SeriesListPage />} />
      <Route path="/cadastrar" element={<SeriesFormPage mode="create" />} />
      <Route path="/series/:id/editar" element={<SeriesFormPage mode="edit" />} />
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  )
}
