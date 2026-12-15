import { useMemo, useState } from 'react'

// Mengambil / mengubah nilai pada objek bersarang dengan path "alamat.kota" (tanpa mutasi).
const getIn = (obj, path) => path.split('.').reduce((o, k) => o?.[k], obj)
function setIn(obj, path, value) {
  const [kepala, ...sisa] = path.split('.')
  if (sisa.length === 0) return { ...obj, [kepala]: value }
  return { ...obj, [kepala]: setIn(obj[kepala] ?? {}, sisa.join('.'), value) }
}

export function useForm(initial, validate) {
  const [values, setValues] = useState(initial)
  const [touched, setTouched] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const errors = useMemo(() => validate(values), [values, validate])

  const handleChange = (e) => {
    const { name, type, checked, value } = e.target
    setValues((v) => setIn(v, name, type === 'checkbox' ? checked : value))
  }
  const handleBlur = (e) => setTouched((t) => ({ ...t, [e.target.name]: true }))

  // Error hanya ditampilkan setelah field disentuh, atau setelah tombol submit ditekan.
  const errorOf = (name) => ((touched[name] || submitted) ? errors[name] : undefined)

  const handleSubmit = (onValid) => (e) => {
    e.preventDefault()
    setSubmitted(true)
    if (Object.keys(errors).length === 0) onValid(values)
  }

  const reset = () => {
    setValues(initial)
    setTouched({})
    setSubmitted(false)
  }

  return { values, errors, errorOf, handleChange, handleBlur, handleSubmit, reset, getIn }
}
