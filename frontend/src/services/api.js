// Semua pemanggilan ke backend lewat satu tempat ini (memakai axios).
import http from './http'

// Menyeragamkan error: selalu Error dengan pesan dari server bila ada.
async function call(promise) {
  try {
    return (await promise).data
  } catch (err) {
    throw new Error(err.response?.data?.message || err.message || 'Terjadi kesalahan')
  }
}

export const getInfo = () => call(http.get('/'))

// Auth
export const register = (body) => call(http.post('/auth/register', body))
export const login = (body) => call(http.post('/auth/login', body))

// Courses (CRUD)
export const getCourses = (params = {}) => {
  const bersih = Object.fromEntries(Object.entries(params).filter(([, v]) => v !== '' && v != null))
  return call(http.get('/courses', { params: bersih }))
}
export const getCourse = (id) => call(http.get(`/courses/${id}`))
export const createCourse = (body) => call(http.post('/courses', body))
export const updateCourse = (id, body) => call(http.put(`/courses/${id}`, body))
export const deleteCourse = (id) => call(http.delete(`/courses/${id}`)) // khusus admin

// Dosen
export const getDosen = () => call(http.get('/dosen'))
