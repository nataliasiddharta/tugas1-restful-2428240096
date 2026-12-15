import { useState } from 'react'
import { Link } from 'react-router-dom'
import { deleteCourse, getCourses } from '../services/api'
import { useAuth } from '../auth/AuthContext'
import { useFetch } from '../hooks'
import Status from '../components/Status'

export default function Courses() {
  const [page, setPage] = useState(1)
  const [sort, setSort] = useState('-createdAt')
  const [semester, setSemester] = useState('')
  const [reload, setReload] = useState(0)
  const [pesan, setPesan] = useState(null)
  const { user, isAdmin } = useAuth()
  const limit = 5

  const hapus = async (c) => {
    if (!window.confirm(`Hapus mata kuliah ${c.kode} - ${c.namaMatkul}?`)) return
    try {
      await deleteCourse(c._id)
      setPesan({ ok: true, teks: `${c.kode} berhasil dihapus` })
      setReload((n) => n + 1)
    } catch (err) {
      setPesan({ ok: false, teks: err.message })
    }
  }

  // Filtering (semester), Sorting, Pagination dikirim sebagai query ke API
  const { data, loading, error } = useFetch(
    () => getCourses({ page, limit, sort, semester }),
    [page, sort, semester, reload],
  )

  return (
    <>
      <h2>Mata Kuliah</h2>
      <p>
        {user
          ? <Link to="/courses/baru">+ Tambah mata kuliah</Link>
          : <><Link to="/login">Login</Link> untuk menambah atau mengubah data.</>}
      </p>
      {pesan && <p className={`info ${pesan.ok ? 'sukses' : 'error'}`}>{pesan.teks}</p>}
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
              <tr><th>Kode</th><th>Mata Kuliah</th><th>SKS</th><th>Smt</th><th>Dosen</th>{user && <th>Aksi</th>}</tr>
            </thead>
            <tbody>
              {data.data.map((c) => (
                <tr key={c._id}>
                  <td>{c.kode}</td>
                  <td><Link to={`/courses/${c._id}`}>{c.namaMatkul}</Link></td>
                  <td>{c.sks}</td>
                  <td>{c.semester}</td>
                  <td>{c.dosenPengampu?.nama ?? '-'}</td>
                  {user && (
                    <td className="aksi">
                      <Link to={`/courses/${c._id}/edit`}>Ubah</Link>
                      {isAdmin && <button className="bahaya" onClick={() => hapus(c)}>Hapus</button>}
                    </td>
                  )}
                </tr>
              ))}
              {data.data.length === 0 && <tr><td colSpan={user ? 6 : 5}>Belum ada data.</td></tr>}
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
