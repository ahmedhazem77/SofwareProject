import { useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../services/api'

const SUCCESS_MESSAGE =
  'If an account exists for that email, you will receive password reset instructions shortly.'

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      await api.post('/auth/forgot-password', { email })
    } catch {
      // Milestone: always show generic success (anti-enumeration)
    } finally {
      setSubmitted(true)
      setLoading(false)
    }
  }

  return (
    <div className="auth-page">
      <h1>Forgot password</h1>
      {submitted ? (
        <p className="banner banner-success">{SUCCESS_MESSAGE}</p>
      ) : (
        <form className="auth-form" onSubmit={handleSubmit}>
          <label>
            Email
            <input
              type="email"
              name="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
            />
          </label>
          {error && <p className="form-error">{error}</p>}
          <button type="submit" disabled={loading}>
            {loading ? 'Sending...' : 'Send reset link'}
          </button>
        </form>
      )}
      <p className="auth-links">
        <Link to="/login">Back to login</Link>
      </p>
    </div>
  )
}
