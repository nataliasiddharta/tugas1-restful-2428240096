import { getInfo } from '../services/api'
import { useFetch } from '../hooks'
import Status from '../components/Status'

export default function Home() {
  const { data, loading, error } = useFetch(getInfo)
  return (
    <>
      <h2>Beranda</h2>
      <Status loading={loading} error={error} />
      {data && (
        <div className="card">
          <p><b>Nama:</b> {data.nama}</p>
          <p><b>NIM:</b> {data.nim}</p>
          <p><b>Resource:</b> {data.resource}</p>
          <p><b>Endpoint API:</b></p>
          <ul>{data.endpoints.map((e) => <li key={e}>{e}</li>)}</ul>
        </div>
      )}
    </>
  )
}
