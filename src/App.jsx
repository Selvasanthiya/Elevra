// src/App.jsx

import React, { useState } from 'react'
import MainLayout from './components/Layout/MainLayout'
// ⭐️ CORRECTED IMPORT NAME: Use initialMockUserData from the utility file
import { initialMockUserData } from './utils/mockData' 
import FeedContent from './components/Feed/FeedContent'
import NetworkContent from './components/Network/NetworkContent'
import JobApplicationPage from './components/Jobs/JobApplicationPage' 
import ResumeBuilderContent from './components/Resume/ResumeBuilderContent'
import AIChatbot from './components/AI/Chat.jsx'
import ProfileContent from './components/Profile/ProfileContent'
import SettingsContent from './components/Settings/SettingsContent'
import LoginPage from './components/Auth/LoginPage'
import SignUpPage from './components/Auth/SignUpPage'
import MessagingPage from './components/Messaging/MessagingPage.jsx'

// Communities pages
import CommunityListPage from './components/communities/CommunityListPage'
import CreateCommunityPage from './components/communities/CreateCommunityPage'
import CommunityPage from './components/communities/CommunityPage'

export default function App() {
  // ⭐️ Set to false to show the login page initially, as discussed.
  const [isAuthenticated, setIsAuthenticated] = useState(false) 
  const [authMode, setAuthMode] = useState('login')
  const [activePage, setActivePage] = useState('Feed')

  // ⭐️ STATE FOR DYNAMIC & EDITABLE PROFILE CONTENT
  const [profileData, setProfileData] = useState(initialMockUserData) 

  const [selectedCommunity, setSelectedCommunity] = useState(null)
  const [customCommunities, setCustomCommunities] = useState([])

  const [posts, setPosts] = useState([
    {
      id: 1,
      author: 'Alex Stone',
      authorInitials: 'A S',
      time: '2h ago',
      content: "Excited to announce my new role as Head of Strategy at Elevra! 🎉",
      likes: 45,
      comments: [{ id: 101, user: 'Maria Chen', userInitials: 'M C', text: "Huge congrats!" }]
    },
    {
      id: 2,
      author: 'Maria Chen',
      authorInitials: 'M C',
      time: '5h ago',
      content: "Just finished a fantastic course on advanced React hooks.",
      likes: 120,
      comments: [{ id: 201, user: 'Alex Stone', userInitials: 'A S', text: "I'll DM you the link." }]
    },
  ])

  // --- Authentication Logic ---
  if (!isAuthenticated) {
    return authMode === 'login' ? (
      <LoginPage
        onLoginSuccess={() => setIsAuthenticated(true)}
        onNavigateToSignUp={() => setAuthMode('signup')}
      />
    ) : (
      <SignUpPage onNavigateToLogin={() => setAuthMode('login')} />
    )
  }

  const onNavigate = (page) => setActivePage(page)
  const onLogout = () => setIsAuthenticated(false)

  // --- Community Handlers (Kept as is) ---
  const handleJoinCommunity = (community) => {
    setSelectedCommunity(community)
    setActivePage('CommunityPage')
  }

  const handleCreateCommunity = (data) => {
    const newCommunity = {
      id: Date.now(),
      name: data.name,
      category: data.category,
      description: data.description,
      members: 1,
    }
    setCustomCommunities([...customCommunities, newCommunity])
    setSelectedCommunity(newCommunity)
    setActivePage('CommunityPage')
  }

  return (
    <MainLayout
      userData={profileData} // ⭐️ Pass state data to MainLayout/Header
      activePage={activePage}
      onNavigate={onNavigate}
      onLogout={onLogout}
    >
      {activePage === 'Feed' && <FeedContent posts={posts} setPosts={setPosts} />}
      {activePage === 'Network' && <NetworkContent userData={profileData} />}
      
      {/* 🟢 JOBS FEATURE: Uses the complete JobApplicationPage */}
      {activePage === 'Jobs' && <JobApplicationPage />}
      
      {activePage === 'Resume' && <ResumeBuilderContent userData={profileData} />}
      {activePage === 'AI Coach' && <AIChatbot />}
      
      {/* 🟢 PROFILE FEATURE: Passes state and setter for dynamic/editable content */}
      {activePage === 'Profile' && (
        <ProfileContent 
          userData={profileData} 
          setUserData={setProfileData}
        />
      )}
      
      {activePage === 'Settings' && <SettingsContent onLogout={onLogout} />}
      {activePage === 'Messaging' && <MessagingPage userData={profileData} />}

      {/* --- Community Routing --- */}
      {activePage === 'Communities' && (
        <CommunityListPage
          onJoin={handleJoinCommunity}
          onCreate={() => setActivePage('CreateCommunity')}
          extraCommunities={customCommunities}
        />
      )}

      {activePage === 'CreateCommunity' && (
        <CreateCommunityPage
          onBack={() => setActivePage('Communities')}
          onSubmit={handleCreateCommunity}
        />
      )}

      {activePage === 'CommunityPage' && selectedCommunity && (
        <CommunityPage
          community={selectedCommunity}
          onBack={() => setActivePage('Communities')}
        />
      )}
    </MainLayout>
  )
}
