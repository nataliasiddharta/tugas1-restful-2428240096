import { useState } from 'react'
import { Link } from 'react-router-dom'
import { getCourses } from '../services/api'
import { useFetch } from '../hooks'
import Status from '../components/Status'

export default function Courses() {
  const [page, setPage] = useState(1)
  const [sort, setSort] = useState('-createdAt')
  const [semester, setSemester] = useState('')
  const limit = 5

  // Filtering (semester), Sorting, Pagination dikirim sebagai query ke API
  const { data, loading, error } = useFetch(
    () => getCourses({ page, limit, sort, semester }),
    [page, sort, semester],
  )

  return (
    <>
      <h2>Mata Kuliah</h2>
      <div className="toolbar">
        <label>Semester{' '}
          <select value={semester} onChange={(e) => { setSemester(e.target.value); setPage(1) }}>
            <option value="">Semua</option>
            {[1, 2, 3, 4, 5, 6, 7, 8].map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </label>
        <label>Urutkan{' '}
          <select value={sort} onChange={(e) => { setSort(e.target.value); setPage(1) }}>
            <option value="-createdAt">Terbaru</option>
            <option value="namaMatkul">Nama A-Z</option>
            <option value="-sks">SKS terbesar</option>
            <option value="sks">SKS terkecil</option>
          </select>
        </label>
      </div>

      <Status loading={loading} error={error} />
      {data && (
        <>
          <table>
            <thead>
              <tr><th>Kode</th><th>Mata Kuliah</th><th>SKS</th><th>Smt</th><th>Dosen</th></tr>
            </thead>
            <tbody>
              {data.data.map((c) => (
                <tr key={c._id}>
                  <td>{c.kode}</td>
                  <td><Link to={`/courses/${c._id}`}>{c.namaMatkul}</Link></td>
                  <td>{c.sks}</td>
                  <td>{c.semester}</td>
                  <td>{c.dosenPengampu?.nama ?? '-'}</td>
                </tr>
              ))}
              {data.data.length === 0 && <tr><td colSpan="5">Belum ada data.</td></tr>}
            </tbody>
          </table>
          <div className="pager">
            <button disabled={page <= 1} onClick={() => setPage(page - 1)}>« Sebelumnya</button>
            <span>Halaman {data.currentPage} dari {data.totalPages || 1} ({data.totalData} data)</span>
            <button disabled={page >= data.totalPages} onClick={() => setPage(page + 1)}>Berikutnya »</button>
          </div>
        </>
      )}
    </>
  )
}
