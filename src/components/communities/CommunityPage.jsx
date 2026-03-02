


import React, { useState } from 'react'

export default function CommunityPage({ community, onBack }) {
  const [isFollowing, setIsFollowing] = useState(false)

  const handleFollowToggle = () => setIsFollowing(!isFollowing)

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

      <div style={{
        background: '#fff',
        padding: '2rem',
        borderRadius: '10px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
        maxWidth: '600px',
        margin: '0 auto'
      }}>
        <h2 style={{ color: '#111827' }}>{community.name}</h2>
        <p style={{ color: '#6B7280', marginBottom: '1rem' }}>{community.description}</p>
        <p style={{ color: '#4B5563' }}>👥 {community.members} members</p>

        <button
          onClick={handleFollowToggle}
          style={{
            marginTop: '1rem',
            background: isFollowing ? '#E5E7EB' : '#4F46E5',
            color: isFollowing ? '#111827' : '#fff',
            border: 'none',
            padding: '0.6rem 1.2rem',
            borderRadius: '6px',
            cursor: 'pointer',
            fontWeight: 500,
          }}
        >
          {isFollowing ? 'Unfollow' : 'Follow'}
        </button>
      </div>
    </div>
  )
}
