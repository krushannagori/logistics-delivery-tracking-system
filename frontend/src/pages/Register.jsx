import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { register } from '../services/authService'

export default function Register() {
  const [form, setForm] = useState({ fullName: '', email: '', password: '', role: 'CUSTOMER' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await register(form.fullName, form.email, form.password, form.role)
      navigate('/login')
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100">
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-2xl shadow-md w-full max-w-sm">
        <h1 className="text-2xl font-bold text-brand-900 mb-1">Create account</h1>
        <p className="text-sm text-slate-500 mb-6">Join the ShipTrack platform</p>

        {error && <div className="bg-red-50 text-red-600 text-sm p-2 rounded mb-4">{error}</div>}

        <input name="fullName" required placeholder="Full name" value={form.fullName} onChange={handleChange}
          className="w-full border border-slate-300 rounded-lg px-3 py-2 mb-4" />
        <input name="email" type="email" required placeholder="Email" value={form.email} onChange={handleChange}
          className="w-full border border-slate-300 rounded-lg px-3 py-2 mb-4" />
        <input name="password" type="password" required placeholder="Password" value={form.password} onChange={handleChange}
          className="w-full border border-slate-300 rounded-lg px-3 py-2 mb-4" />
        <select name="role" value={form.role} onChange={handleChange}
          className="w-full border border-slate-300 rounded-lg px-3 py-2 mb-6">
          <option value="CUSTOMER">Customer</option>
          <option value="DISPATCHER">Dispatcher</option>
          <option value="DELIVERY_AGENT">Delivery Agent</option>
          <option value="ADMIN">Admin</option>
        </select>

        <button type="submit" disabled={loading}
          className="w-full bg-brand-600 hover:bg-brand-700 text-white font-medium py-2.5 rounded-lg transition disabled:opacity-60">
          {loading ? 'Creating...' : 'Create Account'}
        </button>

        <p className="text-sm text-slate-500 mt-4 text-center">
          Already registered? <Link to="/login" className="text-brand-600 font-medium">Sign in</Link>
        </p>
      </form>
    </div>
  )
}
