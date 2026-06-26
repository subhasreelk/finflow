import { useState } from 'react'
import api from '../api/axios'

export default function CSVUploader({ onSuccess }) {
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)

  const handleFile = async (e) => {
    const file = e.target.files[0]
    if (!file) return

    setLoading(true)
    const formData = new FormData()
    formData.append('file', file) // key must match multer field name

    try {
      const { data } = await api.post('/transactions/upload', formData)
      setResult(data.imported)
      onSuccess() // tell parent to refetch transactions
    } catch (err) {
      alert(err.response?.data?.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="bg-[#161616] border border-white/10 rounded-2xl p-4">
      {loading ? (
        <p className="text-green text-sm animate-pulse">Parsing CSV...</p>
      ) : result ? (
        <p className="text-green text-sm">✓ {result} transactions imported</p>
      ) : (
        <label className="cursor-pointer">
          <input type="file" accept=".csv" onChange={handleFile} className="hidden" />
          <div className="text-white/40 text-sm text-center py-4 border border-dashed border-white/10 rounded-xl">
            Tap to upload bank CSV
          </div>
        </label>
      )}
    </div>
  )
}