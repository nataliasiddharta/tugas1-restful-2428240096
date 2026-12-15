import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext'

export default function Layout() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  return (
    <>
      <header>
        <h1>Akademik</h1>
        <nav>
          <NavLink to="/" end>Beranda</NavLink>
          <NavLink to="/courses">Mata Kuliah</NavLink>
          <NavLink to="/dosen">Dosen</NavLink>
        </nav>
        <div className="akun">
          {user ? (
            <>
              <span>{user.nama} <small>({user.role})</small></span>
              <button onClick={() => { logout(); navigate('/login') }}>Keluar</button>
            </>
          ) : (
            <nav>
              <NavLink to="/login">Login</NavLink>
              <NavLink to="/register">Register</NavLink>
            </nav>
          )}
        </div>
      </header>
      <main><Outlet /></main>
    </>
  )
}
