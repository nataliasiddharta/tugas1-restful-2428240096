import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Courses from './pages/Courses'
import CourseDetail from './pages/CourseDetail'
import Dosen from './pages/Dosen'
import Register from './pages/Register'
import CourseForm from './pages/CourseForm'
import EditCourse from './pages/EditCourse'
import Login from './pages/Login'
import { AuthProvider } from './auth/AuthContext'
import ProtectedRoute from './auth/ProtectedRoute'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="courses" element={<Courses />} />
          <Route path="courses/:id" element={<CourseDetail />} />
          <Route path="login" element={<Login />} />
          {/* Halaman wajib login */}
          <Route element={<ProtectedRoute />}>
            <Route path="courses/baru" element={<CourseForm />} />
            <Route path="courses/:id/edit" element={<EditCourse />} />
            <Route path="dosen" element={<Dosen />} />
          </Route>
          <Route path="register" element={<Register />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
      </AuthProvider>
    </BrowserRouter>
  )
}
