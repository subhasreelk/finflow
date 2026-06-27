import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import api from '../api/axios'

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    if (form.password.length < 6) {
      setError('Password must be at least 6 characters')
      return
    }
    setLoading(true)
    try {
      const { data } = await api.post('/auth/register', form)
      localStorage.setItem('token', data.token)
      localStorage.setItem('user', JSON.stringify(data.user))
      navigate('/')
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div
      style={{ minHeight: '100svh', background: '#060606', display: 'flex', flexDirection: 'column' }}
    >
      {/* Ghost background text */}
      <div style={{
        position: 'fixed', bottom: 0, left: 0, right: 0,
        overflow: 'hidden', pointerEvents: 'none', userSelect: 'none',
      }}>
        <p style={{
          fontFamily: "'Syne', sans-serif",
          fontSize: 'clamp(56px, 18vw, 120px)',
          fontWeight: 800,
          color: 'rgba(255,255,255,0.025)',
          letterSpacing: -4, lineHeight: 1, marginBottom: -20,
          whiteSpace: 'nowrap',
        }}>
          FinFlow.
        </p>
      </div>

      {/* Top logo bar */}
      <div style={{ padding: '20px 24px', display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{
          width: 32, height: 32, borderRadius: 9,
          background: '#22c55e',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontFamily: "'Syne', sans-serif", fontSize: 15, fontWeight: 800, color: '#060606',
        }}>F</div>
        <span style={{
          fontFamily: "'Syne', sans-serif",
          fontSize: 18, fontWeight: 800, color: '#fff', letterSpacing: -0.5,
        }}>
          Fin<span style={{ color: '#22c55e' }}>Flow</span>.
        </span>
      </div>

      {/* Form */}
      <div style={{
        flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: '0 24px 40px',
      }}>
        <div style={{ width: '100%', maxWidth: 360, position: 'relative', zIndex: 1 }}>

          {/* Eyebrow */}
          <p style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: 11, color: '#22c55e',
            letterSpacing: '0.7px', textTransform: 'uppercase', marginBottom: 6,
          }}>
            Get started
          </p>

          {/* Heading */}
          <h1 style={{
            fontFamily: "'Syne', sans-serif",
            fontSize: 'clamp(28px, 8vw, 36px)',
            fontWeight: 800, letterSpacing: -1, lineHeight: 1.15,
            color: '#fff', marginBottom: 6,
          }}>
            Create your<br />free account
          </h1>
          <p style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: 13, color: 'rgba(255,255,255,0.4)', marginBottom: 32,
          }}>
            Start tracking your money today.
          </p>

          {/* Error */}
          {error && (
            <div style={{
              background: 'rgba(248,113,113,0.1)', border: '0.5px solid rgba(248,113,113,0.3)',
              borderRadius: 10, padding: '10px 14px', marginBottom: 16,
              fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: '#f87171',
            }}>
              {error}
            </div>
          )}

          {/* Form fields */}
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {[
              { key: 'name',     label: 'Full name', type: 'text',     ph: 'Arjun Kumar' },
              { key: 'email',    label: 'Email',     type: 'email',    ph: 'you@example.com' },
              { key: 'password', label: 'Password',  type: 'password', ph: 'Min. 6 characters' },
            ].map(({ key, label, type, ph }) => (
              <div key={key}>
                <label style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: 11, color: 'rgba(255,255,255,0.45)',
                  letterSpacing: '.4px', textTransform: 'uppercase',
                  display: 'block', marginBottom: 6,
                }}>{label}</label>
                <input
                  type={type}
                  placeholder={ph}
                  value={form[key]}
                  onChange={e => setForm({ ...form, [key]: e.target.value })}
                  required
                  style={{
                    width: '100%', background: '#161616',
                    border: '0.5px solid rgba(255,255,255,0.1)',
                    borderRadius: 12, padding: '13px 16px',
                    color: '#fff', fontSize: 14,
                    fontFamily: "'DM Sans', sans-serif",
                    outline: 'none', boxSizing: 'border-box',
                    transition: 'border-color .15s',
                  }}
                  onFocus={e => e.target.style.borderColor = '#22c55e'}
                  onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
                />
              </div>
            ))}

            <button
              type="submit"
              disabled={loading}
              style={{
                marginTop: 8,
                background: loading ? '#16a34a' : 'linear-gradient(135deg, #22c55e, #4ade80)',
                color: '#060606',
                border: 'none', borderRadius: 12,
                padding: '14px',
                fontFamily: "'Syne', sans-serif",
                fontSize: 15, fontWeight: 800,
                cursor: loading ? 'wait' : 'pointer',
                opacity: loading ? 0.8 : 1,
                transition: 'opacity .15s',
              }}
            >
              {loading ? 'Creating account…' : 'Create account →'}
            </button>
          </form>

          {/* Terms note */}
          <p style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: 11, color: 'rgba(255,255,255,0.2)',
            textAlign: 'center', marginTop: 16, lineHeight: 1.6,
          }}>
            By signing up you agree to keep your finances in check.
          </p>

          {/* Divider */}
          <div style={{
            display: 'flex', alignItems: 'center', gap: 12, margin: '20px 0',
          }}>
            <div style={{ flex: 1, height: 0.5, background: 'rgba(255,255,255,0.08)' }} />
            <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: 'rgba(255,255,255,0.25)' }}>
              OR
            </span>
            <div style={{ flex: 1, height: 0.5, background: 'rgba(255,255,255,0.08)' }} />
          </div>

          <p style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: 13, color: 'rgba(255,255,255,0.4)', textAlign: 'center',
          }}>
            Already have an account?{' '}
            <Link to="/login" style={{ color: '#22c55e', textDecoration: 'none', fontWeight: 600 }}>
              Log in
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}