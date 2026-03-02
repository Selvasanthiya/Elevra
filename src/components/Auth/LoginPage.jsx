import React, { useState, useEffect } from 'react'
import { LogIn } from 'lucide-react'

export default function LoginPage({ onLoginSuccess, onNavigateToSignUp }) {
  const [formData, setFormData] = useState({ email: '', password: '' })
  const [hover, setHover] = useState(false)
  const [visible, setVisible] = useState(false)
  const [glowIndex, setGlowIndex] = useState(0)

  useEffect(() => {
    const fadeTimer = setTimeout(() => setVisible(true), 200)
    const glowInterval = setInterval(() => {
      setGlowIndex((prev) => (prev < 6 ? prev + 1 : 6))
    }, 150)
    return () => {
      clearTimeout(fadeTimer)
      clearInterval(glowInterval)
    }
  }, [])

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    if (formData.email && formData.password) {
      onLoginSuccess()
    }
  }

  const title = 'ELEVRA'.split('')

  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #eef2ff, #c7d2fe)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1rem',
      }}
    >
      {/* Animated Website Name */}
      <h1
        style={{
          fontSize: '2.8rem',
          fontWeight: '800',
          letterSpacing: '6px',
          display: 'flex',
          gap: '8px',
          color: '#4338ca',
          marginBottom: '2rem',
        }}
      >
        {title.map((char, index) => (
          <span
            key={index}
            style={{
              opacity: glowIndex >= index ? 1 : 0,
              transform:
                glowIndex >= index ? 'translateY(0)' : 'translateY(10px)',
              transition: 'all 0.4s ease',
              textShadow:
                glowIndex >= index
                  ? '0 0 15px rgba(79,70,229,0.8), 0 0 25px rgba(79,70,229,0.6)'
                  : 'none',
              animation:
                glowIndex >= index
                  ? 'pulse 2s infinite ease-in-out alternate'
                  : 'none',
            }}
          >
            {char}
          </span>
        ))}
      </h1>

      {/* Login Card */}
      <div
        style={{
          background: '#fff',
          padding: '2.5rem',
          borderRadius: '1.25rem',
          boxShadow: '0 8px 25px rgba(0, 0, 0, 0.08)',
          width: '100%',
          maxWidth: '400px',
          transition: 'opacity 0.8s ease, transform 0.8s ease',
          opacity: visible ? 1 : 0,
          transform: visible ? 'translateY(0)' : 'translateY(25px)',
        }}
      >
        <h2
          style={{
            textAlign: 'center',
            color: '#1e1b4b',
            fontSize: '1.8rem',
            fontWeight: '700',
            marginBottom: '1.5rem',
          }}
        >
          Welcome Back 👋
        </h2>

        <form
          onSubmit={handleSubmit}
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',
          }}
        >
          {/* Email Field */}
          <div>
            <label
              style={{
                display: 'block',
                color: '#4b5563',
                fontSize: '0.9rem',
                marginBottom: '0.25rem',
              }}
            >
              Email
            </label>
            <input
              name="email"
              type="email"
              placeholder="Enter your email"
              onChange={handleChange}
              required
              style={{
                width: '100%',
                padding: '0.7rem',
                borderRadius: '0.5rem',
                border: '1px solid #d1d5db',
                fontSize: '0.95rem',
                outline: 'none',
                transition: 'all 0.25s ease',
              }}
              onFocus={(e) => {
                e.target.style.borderColor = '#6366f1'
                e.target.style.boxShadow = '0 0 0 3px rgba(99, 102, 241, 0.25)'
              }}
              onBlur={(e) => {
                e.target.style.borderColor = '#d1d5db'
                e.target.style.boxShadow = 'none'
              }}
            />
          </div>

          {/* Password Field */}
          <div>
            <label
              style={{
                display: 'block',
                color: '#4b5563',
                fontSize: '0.9rem',
                marginBottom: '0.25rem',
              }}
            >
              Password
            </label>
            <input
              name="password"
              type="password"
              placeholder="Enter your password"
              onChange={handleChange}
              required
              style={{
                width: '100%',
                padding: '0.7rem',
                borderRadius: '0.5rem',
                border: '1px solid #d1d5db',
                fontSize: '0.95rem',
                outline: 'none',
                transition: 'all 0.25s ease',
              }}
              onFocus={(e) => {
                e.target.style.borderColor = '#6366f1'
                e.target.style.boxShadow = '0 0 0 3px rgba(99, 102, 241, 0.25)'
              }}
              onBlur={(e) => {
                e.target.style.borderColor = '#d1d5db'
                e.target.style.boxShadow = 'none'
              }}
            />
          </div>

          {/* Login Button */}
          <button
            type="submit"
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => setHover(false)}
            style={{
              backgroundColor: hover ? '#4338ca' : '#4f46e5',
              color: '#fff',
              fontWeight: '600',
              padding: '0.75rem',
              border: 'none',
              borderRadius: '0.6rem',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.5rem',
              transform: hover ? 'scale(1.03)' : 'scale(1)',
              transition: 'all 0.25s ease',
            }}
          >
            <LogIn size={18} /> Log In
          </button>
        </form>

        {/* Sign Up Section */}
        <p
          style={{
            textAlign: 'center',
            color: '#4b5563',
            marginTop: '1.5rem',
            fontSize: '0.9rem',
          }}
        >
          Don't have an account?{' '}
          <button
            onClick={onNavigateToSignUp}
            style={{
              background: 'none',
              border: 'none',
              color: '#4f46e5',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'color 0.2s ease',
            }}
            onMouseEnter={(e) => (e.target.style.color = '#4338ca')}
            onMouseLeave={(e) => (e.target.style.color = '#4f46e5')}
          >
            Sign Up
          </button>
        </p>
      </div>
    </div>
  )
}




