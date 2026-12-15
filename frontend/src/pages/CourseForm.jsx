import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { createCourse, getDosen, updateCourse } from '../services/api'
import { useFetch } from '../hooks'
import { useForm } from '../useForm'
import { validateCourse } from '../validators'
import Field from '../components/Field'
import Status from '../components/Status'

const HARI = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu']
const jadwalKosong = { hari: '', jamMulai: '', jamSelesai: '', ruangan: '' }

// Nilai awal form. Mode edit: diisi dari data mata kuliah yang sudah ada.
function nilaiAwal(course) {
  if (!course) {
    return { kode: '', namaMatkul: '', sks: '', semester: '', dosenPengampu: '', jadwal: jadwalKosong }
  }
  const j = course.jadwal?.[0] ?? jadwalKosong
  return {
    kode: course.kode,
    namaMatkul: course.namaMatkul,
    sks: String(course.sks),
    semester: String(course.semester),
    dosenPengampu: course.dosenPengampu?._id ?? '',
    // State bersarang: jadwal.hari, jadwal.jamMulai, jadwal.jamSelesai, jadwal.ruangan
    jadwal: { hari: j.hari, jamMulai: j.jamMulai, jamSelesai: j.jamSelesai, ruangan: j.ruangan },
  }
}

// Dipakai untuk Tambah (tanpa props) dan Ubah (props course).
export default function CourseForm({ course }) {
  const edit = Boolean(course)
  const navigate = useNavigate()
  const form = useForm(nilaiAwal(course), validateCourse)
  const dosen = useFetch(getDosen)
  const [kirim, setKirim] = useState({ loading: false, error: null })

  const onValid = async (v) => {
    setKirim({ loading: true, error: null })
    const body = {
      kode: v.kode.trim().toUpperCase(),
      namaMatkul: v.namaMatkul.trim(),
      sks: Number(v.sks),
      semester: Number(v.semester),
      dosenPengampu: v.dosenPengampu,
      // embedding: jadwal pertama dari form, jadwal lain (jika ada) dipertahankan
      jadwal: [{ ...v.jadwal, ruangan: v.jadwal.ruangan.trim() }, ...(course?.jadwal?.slice(1) ?? [])],
    }
    try {
      const res = edit ? await updateCourse(course._id, body) : await createCourse(body)
      navigate(`/courses/${res.data._id}`)
    } catch (err) {
      setKirim({ loading: false, error: err.message })
    }
  }

  return (
    <>
      <p><Link to="/courses">← Kembali</Link></p>
      <h2>{edit ? 'Ubah Mata Kuliah' : 'Tambah Mata Kuliah'}</h2>
      <Status loading={dosen.loading} error={dosen.error} />
      <form className="card form" onSubmit={form.handleSubmit(onValid)} noValidate>
        <Field form={form} name="kode" label="Kode" placeholder="SI302" />
        <Field form={form} name="namaMatkul" label="Nama mata kuliah" />
        <Field form={form} name="sks" label="SKS" type="number" min="1" max="6" />
        <Field form={form} name="semester" label="Semester" type="number" min="1" max="8" />
        <Field form={form} name="dosenPengampu" label="Dosen pengampu" as="select">
          <option value="">-- pilih dosen --</option>
          {dosen.data?.data.map((d) => <option key={d._id} value={d._id}>{d.nama}</option>)}
        </Field>

        <fieldset>
          <legend>Jadwal</legend>
          <Field form={form} name="jadwal.hari" label="Hari" as="select">
            <option value="">-- pilih hari --</option>
            {HARI.map((h) => <option key={h} value={h}>{h}</option>)}
          </Field>
          <Field form={form} name="jadwal.jamMulai" label="Jam mulai" type="time" />
          <Field form={form} name="jadwal.jamSelesai" label="Jam selesai" type="time" />
          <Field form={form} name="jadwal.ruangan" label="Ruangan" />
        </fieldset>

        {kirim.error && <p className="info error">Gagal menyimpan: {kirim.error}</p>}
        <button type="submit" disabled={kirim.loading}>{kirim.loading ? 'Menyimpan...' : 'Simpan'}</button>
      </form>
    </>
  )
}
