import { BrowserRouter, Navigate, Outlet, Route, Routes, useNavigate } from 'react-router-dom'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import LocationsPage from './pages/LocationsPage'
import LocationDetailPage from './pages/LocationDetailPage'

// "Portero" de las páginas privadas + barra con el botón de cerrar sesión
function ProtectedLayout() {
  const navigate = useNavigate()

  // Sin token no pasas: te manda al login
  if (!localStorage.getItem('token')) {
    return <Navigate to="/login" replace />
  }

  function logout() {
    localStorage.removeItem('token')
    navigate('/login')
  }

  return (
    <div className="min-h-screen bg-slate-100">
      <header className="flex items-center justify-between bg-white px-6 py-3 shadow">
        <span className="font-bold">Mantenimiento del campus</span>
        <button onClick={logout} className="rounded bg-red-600 px-3 py-1 text-white">
          Cerrar sesión
        </button>
      </header>
      <main className="mx-auto max-w-3xl p-6">
        <Outlet />
      </main>
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/locations" replace />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route element={<ProtectedLayout />}>
          <Route path="/locations" element={<LocationsPage />} />
          <Route path="/locations/:id" element={<LocationDetailPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}