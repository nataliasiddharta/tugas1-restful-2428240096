import { useEffect, useState } from 'react'

// Hook kecil: jalankan fungsi async, kembalikan { data, loading, error }
export function useFetch(fn, deps = []) {
  const [state, setState] = useState({ data: null, loading: true, error: null })
  useEffect(() => {
    let batal = false
    setState((s) => ({ ...s, loading: true, error: null }))
    fn()
      .then((data) => !batal && setState({ data, loading: false, error: null }))
      .catch((e) => !batal && setState({ data: null, loading: false, error: e.message }))
    return () => {
      batal = true
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
  return state
}
