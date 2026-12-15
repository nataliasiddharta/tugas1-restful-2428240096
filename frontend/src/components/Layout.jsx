import { NavLink, Outlet } from 'react-router-dom'

export default function Layout() {
  return (
    <>
      <header>
        <h1>Akademik</h1>
        <nav>
          <NavLink to="/" end>Beranda</NavLink>
          <NavLink to="/courses">Mata Kuliah</NavLink>
          <NavLink to="/dosen">Dosen</NavLink>
        </nav>
      </header>
      <main><Outlet /></main>
    </>
  )
}
