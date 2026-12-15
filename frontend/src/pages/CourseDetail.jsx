import { Link, useParams } from 'react-router-dom'
import { getCourse } from '../services/api'
import { useFetch } from '../hooks'
import Status from '../components/Status'

export default function CourseDetail() {
  const { id } = useParams()
  const { data, loading, error } = useFetch(() => getCourse(id), [id])
  const c = data?.data
  return (
    <>
      <p><Link to="/courses">← Kembali</Link></p>
      <Status loading={loading} error={error} />
      {c && (
        <div className="card">
          <h2>{c.namaMatkul} <small>({c.kode})</small></h2>
          <p>{c.sks} SKS · Semester {c.semester}</p>
          <p><b>Dosen:</b> {c.dosenPengampu?.nama} ({c.dosenPengampu?.email})</p>
          <h3>Jadwal</h3>
          <ul>
            {c.jadwal.map((j) => (
              <li key={j._id}>{j.hari}, {j.jamMulai}–{j.jamSelesai} di {j.ruangan}</li>
            ))}
            {c.jadwal.length === 0 && <li>Belum ada jadwal.</li>}
          </ul>
        </div>
      )}
    </>
  )
}
