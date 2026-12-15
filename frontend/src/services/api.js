// Semua pemanggilan ke backend lewat satu tempat ini.
const BASE_URL = import.meta.env.VITE_API_URL

async function request(path) {
  const res = await fetch(`${BASE_URL}${path}`)
  const json = await res.json()
  if (!res.ok) throw new Error(json.message || 'Terjadi kesalahan')
  return json
}

export const getInfo = () => request('/')
export const getCourses = (params = {}) => {
  const qs = new URLSearchParams(
    Object.fromEntries(Object.entries(params).filter(([, v]) => v !== '' && v != null)),
  )
  return request(`/courses?${qs}`)
}
export const getCourse = (id) => request(`/courses/${id}`)
export const getDosen = () => request('/dosen')
