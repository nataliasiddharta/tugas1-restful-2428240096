import { Link, useParams } from 'react-router-dom'
import { getCourse } from '../services/api'
import { useFetch } from '../hooks'
import Status from '../components/Status'
import CourseForm from './CourseForm'

export default function EditCourse() {
  const { id } = useParams()
  const { data, loading, error } = useFetch(() => getCourse(id), [id])
  if (loading || error) return <><p><Link to="/courses">← Kembali</Link></p><Status loading={loading} error={error} /></>
  return <CourseForm course={data.data} />
}
