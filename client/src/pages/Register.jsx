import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import api from '../api/axios'

export default function Register() {
  const [form, setForm] = useState({ name:'', email:'', password:'' })
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const { data } = await api.post('/auth/register', form)
      localStorage.setItem('token', data.token)
      localStorage.setItem('user', JSON.stringify(data.user))
      navigate('/')
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong')
    }
  }

  return (
    <div className="min-h-screen bg-[#060606] flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <h1 className="font-display text-3xl font-black text-white mb-2">
          Create account
        </h1>
        <p className="text-white/40 text-sm mb-8">Start tracking your money</p>

        {error && <p className="text-red-400 text-sm mb-4">{error}</p>}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {['name','email','password'].map(field => (
            <input key={field} type={field==='password'?'password':'text'}
              placeholder={field.charAt(0).toUpperCase()+field.slice(1)}
              value={form[field]}
              onChange={e => setForm({...form,[field]:e.target.value})}
              className="bg-[#161616] border border-white/10 rounded-xl px-4 py-3 text-white text-sm outline-none focus:border-green"
            />
          ))}
          <button type="submit"
            className="bg-green text-black font-display font-bold py-3 rounded-xl">
            Create account
          </button>
        </form>
        <p className="text-white/40 text-sm mt-6 text-center">
          Already have an account? <Link to="/login" className="text-green">Log in</Link>
        </p>
      </div>
    </div>
  )
}
