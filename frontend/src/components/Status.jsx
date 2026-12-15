export default function Status({ loading, error }) {
  if (loading) return <p className="info">Memuat data...</p>
  if (error) return <p className="info error">Gagal: {error}. Pastikan API berjalan di {import.meta.env.VITE_API_URL}</p>
  return null
}
