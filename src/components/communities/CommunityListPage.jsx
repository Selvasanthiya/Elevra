



import React from 'react'

export default function CommunityListPage({ onJoin, onCreate, extraCommunities = [] }) {
  const defaultCommunities = [
    { id: 1, name: 'AI Innovators', category: 'AI', description: 'A space for AI/ML developers.', members: 2300 },
    { id: 2, name: 'Women in Tech', category: 'Tech', description: 'Empowering women through technology.', members: 1800 },
    { id: 3, name: 'Web Developers Hub', category: 'Web', description: 'Full-stack devs and designers.', members: 3500 },
  ]

  const communities = [...defaultCommunities, ...extraCommunities]

  return (
    <div style={{ padding: '2rem', backgroundColor: '#f9fafb', minHeight: '100vh' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2 style={{ color: '#4F46E5', fontWeight: '700' }}>🌐 Communities</h2>
        <button
          onClick={onCreate}
          style={{
            background: '#4F46E5',
            color: '#fff',
            border: 'none',
            padding: '0.6rem 1.2rem',
            borderRadius: '6px',
            cursor: 'pointer',
            fontWeight: '500',
          }}
        >
          + Create Community
        </button>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem', marginTop: '1.5rem' }}>
        {communities.map((c) => (
          <div
            key={c.id}
            style={{
              background: '#fff',
              padding: '1rem 1.5rem',
              borderRadius: '10px',
              width: '280px',
              boxShadow: '0 3px 10px rgba(0,0,0,0.08)',
            }}
          >
            <h3 style={{ marginBottom: '0.5rem', color: '#111827' }}>{c.name}</h3>
            <p style={{ color: '#6B7280', fontSize: '0.9rem', minHeight: '60px' }}>{c.description}</p>
            <p style={{ color: '#4B5563', fontSize: '0.85rem' }}>👥 {c.members} members</p>
            <button
              onClick={() => onJoin(c)}
              style={{
                marginTop: '0.8rem',
                background: '#4F46E5',
                color: '#fff',
                border: 'none',
                padding: '0.5rem 1rem',
                borderRadius: '6px',
                cursor: 'pointer',
              }}
            >
              Join
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
