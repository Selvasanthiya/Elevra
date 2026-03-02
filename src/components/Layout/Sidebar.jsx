// import React from 'react'
// import { Home, Users, Briefcase, FileText, Zap, MessageSquare } from 'lucide-react'

// const navItems = [
//   { name: 'Feed', Icon: Home },
//   { name: 'Network', Icon: Users },
//   { name: 'Jobs', Icon: Briefcase },
//   { name: 'Resume', Icon: FileText },
//   { name: 'AI Coach', Icon: Zap },
//   { name: 'Messaging', Icon: MessageSquare },
// ]

// export default function Sidebar({ activePage, onNavigate }){
//   return (
//     <nav style={{ width: '200px', padding: '1rem', borderRight: '1px solid #E5E7EB', backgroundColor: '#fff' }}>
//       {navItems.map(item => (
//         <button key={item.name} onClick={() => onNavigate(item.name)} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', width: '100%', padding: '0.75rem', marginBottom: '0.5rem', borderRadius: '0.5rem', backgroundColor: activePage===item.name ? '#E0E7FF' : 'transparent', border: 'none', cursor: 'pointer' }}>
//           <item.Icon /> {item.name}
//         </button>
//       ))}
//     </nav>
//   )
// }










import React from 'react'
import {
  Home,
  Users,
  Briefcase,
  FileText,
  Zap,
  MessageSquare,
  Globe2
} from 'lucide-react'

// ✅ Updated navigation list to include "Communities"
const navItems = [
  { name: 'Feed', Icon: Home },
  { name: 'Network', Icon: Users },
  { name: 'Jobs', Icon: Briefcase },
  { name: 'Resume', Icon: FileText },
  { name: 'AI Coach', Icon: Zap },
  { name: 'Messaging', Icon: MessageSquare },
  { name: 'Communities', Icon: Globe2 } // 👈 Newly added
]

export default function Sidebar({ activePage, onNavigate }) {
  return (
    <nav
      style={{
        width: '230px',
        backgroundColor: '#ffffff',
        padding: '1rem',
        borderRight: '1px solid #E5E7EB',
        display: 'flex',
        flexDirection: 'column',
        minHeight: '100vh',
        boxShadow: '2px 0 6px rgba(0,0,0,0.05)',
        position: 'sticky',
        top: 0,
      }}
    >
      {/* Sidebar Header */}
      <div
        style={{
          marginBottom: '1.8rem',
          textAlign: 'center',
          color: '#4F46E5',
          fontWeight: '800',
          fontSize: '1.3rem',
          letterSpacing: '0.5px',
        }}
      >
        Elevra
      </div>

      {/* Navigation Buttons */}
      {navItems.map(({ name, Icon }) => {
        const isActive = activePage === name
        return (
          <button
            key={name}
            onClick={() => onNavigate(name)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
              width: '100%',
              padding: '0.75rem 1rem',
              marginBottom: '0.5rem',
              borderRadius: '0.6rem',
              backgroundColor: isActive ? '#EEF2FF' : 'transparent',
              color: isActive ? '#4F46E5' : '#374151',
              border: 'none',
              cursor: 'pointer',
              fontWeight: isActive ? '600' : '500',
              transition: 'all 0.2s ease-in-out',
              textAlign: 'left',
            }}
            onMouseEnter={(e) => {
              if (!isActive) e.currentTarget.style.backgroundColor = '#F3F4F6'
            }}
            onMouseLeave={(e) => {
              if (!isActive) e.currentTarget.style.backgroundColor = 'transparent'
            }}
          >
            <Icon size={18} />
            <span>{name}</span>
          </button>
        )
      })}
    </nav>
  )
}
