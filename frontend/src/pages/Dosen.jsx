import { getDosen } from '../services/api'
import { useFetch } from '../hooks'
import Status from '../components/Status'

export default function Dosen() {
  const { data, loading, error } = useFetch(getDosen)
  return (
    <>
      <h2>Dosen</h2>
      <Status loading={loading} error={error} />
      {data && (
        <table>
          <thead><tr><th>NIDN</th><th>Nama</th><th>Email</th></tr></thead>
          <tbody>
            {data.data.map((d) => (
              <tr key={d._id}><td>{d.nidn}</td><td>{d.nama}</td><td>{d.email}</td></tr>
            ))}
            {data.data.length === 0 && <tr><td colSpan="3">Belum ada data.</td></tr>}
          </tbody>
        </table>
      )}
    </>
  )
}
