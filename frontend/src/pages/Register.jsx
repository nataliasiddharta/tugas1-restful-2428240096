import { useState } from 'react'
import { Link } from 'react-router-dom'
import { register } from '../services/api'
import { useForm } from '../useForm'
import { validateRegister } from '../validators'
import Field from '../components/Field'

// State bersarang: alamat.jalan, alamat.kota, alamat.kodePos
const awal = {
  nama: '', email: '', noHp: '', password: '', konfirmasiPassword: '',
  alamat: { jalan: '', kota: '', kodePos: '' },
  setuju: false,
}

export default function Register() {
  const form = useForm(awal, validateRegister)
  const [hasil, setHasil] = useState(null)

  const [kirim, setKirim] = useState({ loading: false, error: null })

  // konfirmasiPassword & setuju hanya untuk validasi di klien, tidak dikirim.
  const onValid = async ({ konfirmasiPassword: _k, setuju: _s, ...data }) => {
    setKirim({ loading: true, error: null })
    try {
      const res = await register(data)
      setHasil(res.data)
      setKirim({ loading: false, error: null })
      form.reset()
    } catch (err) {
      setKirim({ loading: false, error: err.message })
    }
  }

  return (
    <>
      <h2>Register</h2>
      {hasil && (
        <div className="card ok">
          <b>Registrasi berhasil.</b> Akun {hasil.email} sudah dibuat. <Link to="/login">Login sekarang</Link>
        </div>
      )}
      <form className="card form" onSubmit={form.handleSubmit(onValid)} noValidate>
        <Field form={form} name="nama" label="Nama lengkap" />
        <Field form={form} name="email" label="Email" type="email" />
        <Field form={form} name="noHp" label="No. HP" placeholder="081234567890" />
        <Field form={form} name="password" label="Password" type="password" />
        <Field form={form} name="konfirmasiPassword" label="Konfirmasi password" type="password" />

        <fieldset>
          <legend>Alamat</legend>
          <Field form={form} name="alamat.jalan" label="Jalan" />
          <Field form={form} name="alamat.kota" label="Kota" />
          <Field form={form} name="alamat.kodePos" label="Kode pos" inputMode="numeric" maxLength={5} />
        </fieldset>

        <div className="field">
          <label className="check">
            <input type="checkbox" name="setuju" checked={form.values.setuju}
              onChange={form.handleChange} onBlur={form.handleBlur} />
            Saya menyetujui syarat dan ketentuan
          </label>
          {form.errorOf('setuju') && <small className="err">{form.errorOf('setuju')}</small>}
        </div>

        {kirim.error && <p className="info error">{kirim.error}</p>}
        <button type="submit" disabled={kirim.loading}>{kirim.loading ? 'Memproses...' : 'Daftar'}</button>
      </form>
    </>
  )
}
