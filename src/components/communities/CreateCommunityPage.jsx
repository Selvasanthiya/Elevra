




import React, { useState } from 'react'

export default function CreateCommunityPage({ onSubmit, onBack }) {
  const [name, setName] = useState('')
  const [category, setCategory] = useState('')
  const [description, setDescription] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (name && category && description) {
      onSubmit({ name, category, description })
    } else {
      alert('Please fill in all fields')
    }
  }

  return (
    <div style={{ padding: '2rem', background: '#f9fafb', minHeight: '100vh' }}>
      <button
        onClick={onBack}
        style={{
          background: 'transparent',
          border: 'none',
          color: '#4F46E5',
          fontWeight: 500,
          cursor: 'pointer',
          marginBottom: '1rem',
        }}
      >
        ← Back to Communities
      </button>

      <form
        onSubmit={handleSubmit}
        style={{
          background: '#fff',
          padding: '2rem',
          borderRadius: '10px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
          maxWidth: '500px',
          margin: '0 auto',
        }}
      >
        <h2 style={{ color: '#111827', marginBottom: '1rem' }}>Create a New Community</h2>

        <label style={{ display: 'block', marginBottom: '0.5rem', color: '#4B5563' }}>Name</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{
            width: '100%',
            padding: '0.5rem',
            marginBottom: '1rem',
            borderRadius: '6px',
            border: '1px solid #D1D5DB',
          }}
        />

        <label style={{ display: 'block', marginBottom: '0.5rem', color: '#4B5563' }}>Category</label>
        <input
          type="text"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          style={{
            width: '100%',
            padding: '0.5rem',
            marginBottom: '1rem',
            borderRadius: '6px',
            border: '1px solid #D1D5DB',
          }}
        />

        <label style={{ display: 'block', marginBottom: '0.5rem', color: '#4B5563' }}>Description</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          style={{
            width: '100%',
            padding: '0.5rem',
            borderRadius: '6px',
            border: '1px solid #D1D5DB',
            minHeight: '100px',
          }}
        />

        <button
          type="submit"
          style={{
            marginTop: '1rem',
            background: '#4F46E5',
            color: '#fff',
            border: 'none',
            padding: '0.6rem 1.2rem',
            borderRadius: '6px',
            cursor: 'pointer',
            fontWeight: 500,
          }}
        >
          Create
        </button>
      </form>
    </div>
  )
}
