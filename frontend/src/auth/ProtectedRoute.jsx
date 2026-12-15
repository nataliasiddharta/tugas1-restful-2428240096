import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from './AuthContext'

// Halaman wajib login. Dengan adminOnly, hanya role admin yang boleh masuk.
export default function ProtectedRoute({ adminOnly = false }) {
  const { user, isAdmin } = useAuth()
  const location = useLocation()

  if (!user) return <Navigate to="/login" replace state={{ from: location.pathname }} />
  if (adminOnly && !isAdmin) return <p className="info error">Akses ditolak: halaman ini khusus admin.</p>
  return <Outlet />
}
