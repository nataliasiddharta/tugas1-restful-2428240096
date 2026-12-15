import { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext'
import { useForm } from '../useForm'
import { validateLogin } from '../validators'
import Field from '../components/Field'

export default function Login() {
  const { user, login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const tujuan = location.state?.from || '/courses'
  const form = useForm({ email: '', password: '' }, validateLogin)
  const [kirim, setKirim] = useState({ loading: false, error: null })

  if (user) return <Navigate to={tujuan} replace />

  const onValid = async ({ email, password }) => {
    setKirim({ loading: true, error: null })
    try {
      await login(email, password)
      navigate(tujuan, { replace: true })
    } catch (err) {
      setKirim({ loading: false, error: err.message })
    }
  }

  return (
    <>
      <h2>Login</h2>
      {location.state?.from && <p className="info">Silakan login untuk membuka halaman tersebut.</p>}
      <form className="card form" onSubmit={form.handleSubmit(onValid)} noValidate>
        <Field form={form} name="email" label="Email" type="email" />
        <Field form={form} name="password" label="Password" type="password" />
        {kirim.error && <p className="info error">{kirim.error}</p>}
        <button type="submit" disabled={kirim.loading}>{kirim.loading ? 'Memproses...' : 'Masuk'}</button>
        <p>Belum punya akun? <Link to="/register">Register</Link></p>
      </form>
    </>
  )
}
