import React, { useState } from 'react'
import { UserPlus } from 'lucide-react'

export default function SignUpPage({ onNavigateToLogin }) {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    // Password validation
    if (formData.password !== formData.confirmPassword) {
      setError("Passwords don't match")
      setLoading(false)
      return
    }

    try {
      // API request to backend
      const res = await fetch('http://127.0.0.1:8000/api/signup/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: formData.username,
          email: formData.email,
          password: formData.password,
        }),
      })

      const data = await res.json()

      if (!res.ok) {
        setError(data.detail || JSON.stringify(data))
      } else {
        // Redirect to login page after success
        setTimeout(() => {
          onNavigateToLogin()
        }, 1000)
      }
    } catch (err) {
      setError('Network error: ' + err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #eef2ff, #c7d2fe)',
      }}
    >
      <div
        style={{
          background: '#fff',
          padding: '2rem',
          borderRadius: '10px',
          width: '420px',
          boxShadow: '0 8px 25px rgba(0,0,0,0.08)',
          textAlign: 'center',
        }}
      >
        {/* Website name */}
        <h1
          style={{
            fontSize: '2rem',
            fontWeight: '800',
            color: '#4338ca',
            letterSpacing: '4px',
            marginBottom: '1rem',
            textShadow:
              '0 0 15px rgba(79,70,229,0.7), 0 0 25px rgba(79,70,229,0.5)',
          }}
        >
          ELEVRA
        </h1>

        <h2
          style={{
            fontSize: '1.5rem',
            marginBottom: '1.5rem',
            color: '#1f2937',
          }}
        >
          Create your account
        </h2>

        <form
          onSubmit={handleSubmit}
          style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}
        >
          <input
            name="username"
            placeholder="Username"
            required
            onChange={handleChange}
            style={inputStyle}
          />
          <input
            name="email"
            type="email"
            placeholder="Email"
            required
            onChange={handleChange}
            style={inputStyle}
          />
          <input
            name="password"
            type="password"
            placeholder="Password"
            required
            onChange={handleChange}
            style={inputStyle}
          />
          <input
            name="confirmPassword"
            type="password"
            placeholder="Confirm Password"
            required
            onChange={handleChange}
            style={inputStyle}
          />

          <button
            type="submit"
            disabled={loading}
            style={{
              background: loading ? '#a5b4fc' : '#4f46e5',
              color: '#fff',
              padding: '0.8rem',
              borderRadius: '6px',
              border: 'none',
              fontSize: '1rem',
              fontWeight: '600',
              cursor: loading ? 'not-allowed' : 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.5rem',
              transition: 'all 0.25s ease',
            }}
            onMouseEnter={(e) => {
              if (!loading) e.target.style.background = '#4338ca'
            }}
            onMouseLeave={(e) => {
              if (!loading) e.target.style.background = '#4f46e5'
            }}
          >
            <UserPlus size={18} /> {loading ? 'Registering...' : 'Sign Up'}
          </button>
        </form>

        {error && (
          <p
            style={{
              color: 'red',
              marginTop: '1rem',
              fontSize: '0.9rem',
            }}
          >
            {error}
          </p>
        )}

        <p style={{ marginTop: '1rem', fontSize: '0.95rem', color: '#4b5563' }}>
          Already have an account?{' '}
          <button
            onClick={onNavigateToLogin}
            style={{
              background: 'none',
              border: 'none',
              color: '#4f46e5',
              fontWeight: '600',
              cursor: 'pointer',
            }}
            onMouseEnter={(e) => (e.target.style.color = '#4338ca')}
            onMouseLeave={(e) => (e.target.style.color = '#4f46e5')}
          >
            Log In
          </button>
        </p>
      </div>
    </div>
  )
}

// Shared input style
const inputStyle = {
  padding: '0.7rem',
  borderRadius: '6px',
  border: '1px solid #d1d5db',
  fontSize: '1rem',
  outline: 'none',
  transition: '0.25s',
}








