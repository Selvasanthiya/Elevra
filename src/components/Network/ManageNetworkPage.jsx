import React, { useState, useCallback, useMemo } from 'react';
import UserAvatar from '../shared/UserAvatar'; // Assumed component

// --- 1. COMPLEX SIMULATED DATA MODEL ---
const ALL_USERS_DATA = [
  // User 1 (The current user, implicitly)
  { id: 100, name: 'Current User', role: 'Full-Stack Developer', school: 'IIT Delhi', company: 'InnovateX', skills: ['React', 'NodeJS', 'AI'], connections: [101, 102] },

  // Current Connections (1st degree)
  { id: 101, name: 'Ravi Kumar', role: 'CEO - TechNova Pvt Ltd', school: 'Harvard', company: 'TechNova', skills: ['Strategy', 'Leadership', 'Finance'], connections: [100, 103, 104] },
  { id: 102, name: 'Anjali Singh', role: 'Product Manager - InnovateX', school: 'IIT Delhi', company: 'InnovateX', skills: ['Product Mgmt', 'React', 'UX'], connections: [100, 103, 105] },
  
  // Pending Invitations (user is receiving a request from Nisha)
  { id: 103, name: 'Nisha Patel', role: 'Data Scientist', school: 'Stanford', company: 'Google', skills: ['Python', 'ML', 'SQL'], connections: [101, 102, 106], status: 'pending_invite' },
  
  // Potential PYMK Candidates (2nd/3rd degree)
  { id: 104, name: 'Vikram Menon', role: 'HR Manager', school: 'IIM Bangalore', company: 'TechNova', skills: ['Hiring', 'Recruitment'], connections: [101, 107] }, 
  { id: 105, name: 'Sneha Reddy', role: 'Software Engineer', school: 'IIT Delhi', company: 'Flipkart', skills: ['React', 'NodeJS'], connections: [102, 108] }, 
  { id: 106, name: 'Arun Raj', role: 'Frontend Developer', school: 'NIT Bhopal', company: 'InnovateX', skills: ['UX', 'Angular'], connections: [103, 109] }, 
  { id: 107, name: 'Priya Das', role: 'Student - CSE', school: 'JNTU', company: 'None', skills: ['C++', 'DSA'], connections: [104, 110] }, 
];
// ---------------------------------------------

// --- 2. SIMULATED GRAPH-BASED PYMK ALGORITHM ---
const calculatePymkScore = (currentUser, candidate) => {
  if (currentUser.id === candidate.id || currentUser.connections.includes(candidate.id)) {
    return { score: 0, reasons: [] };
  }

  let score = 0;
  let reasons = [];

  // 1. Shared Connections (5 points per mutual connection)
  const sharedConnections = currentUser.connections.filter(
    id => candidate.connections.includes(id)
  );
  const mutualConnectionNames = ALL_USERS_DATA.filter(u => sharedConnections.includes(u.id)).map(u => u.name);

  if (sharedConnections.length > 0) {
    score += sharedConnections.length * 5; 
    reasons.push(`${sharedConnections.length} mutual connection(s)`);
  }

  // 2. Shared Company (4 points)
  if (candidate.company && candidate.company === currentUser.company) {
    score += 4; 
    reasons.push(`Same company (${candidate.company})`);
  }

  // 3. Shared School (3 points)
  if (candidate.school && candidate.school === currentUser.school) {
    score += 3; 
    reasons.push(`Same school (${candidate.school})`);
  }

  // 4. Shared Skills (2 points per shared skill)
  const sharedSkills = candidate.skills.filter(
    skill => currentUser.skills.includes(skill)
  );
  if (sharedSkills.length > 0) {
    score += sharedSkills.length * 2; 
    reasons.push(`${sharedSkills.length} shared skill(s)`);
  }
    
  let scoreText = reasons.join(', ');
  if (sharedConnections.length > 0) {
      scoreText = `${sharedConnections.length} mutual connection(s): ${mutualConnectionNames[0]}...`;
  } else if (reasons.length > 0) {
      scoreText = reasons[0];
  } else {
      scoreText = 'Based on your profile.';
  }

  return { score, reasons, scoreText };
};
// ---------------------------------------------


export default function ManageNetworkPage({ onBack }) {
  const [currentUser, setCurrentUser] = useState(ALL_USERS_DATA.find(u => u.id === 100));
  const [data, setData] = useState(ALL_USERS_DATA.filter(u => u.id !== 100)); 
  const [activeTab, setActiveTab] = useState('connections'); 
  const [searchTerm, setSearchTerm] = useState(''); 

  // Derived Data
  const connections = data.filter(u => currentUser.connections.includes(u.id));
  const invitations = data.filter(u => u.status === 'pending_invite');

  // --- PYMK Algorithm Execution (Memoized and Filtered) ---
  const peopleYouMayKnow = useMemo(() => {
    const candidates = data.filter(u => 
      !currentUser.connections.includes(u.id) && u.status !== 'pending_invite'
    );
    
    // 1. Calculate Score
    let recommended = candidates
      .map(candidate => ({
        ...candidate,
        ...calculatePymkScore(currentUser, candidate),
      }))
      .filter(candidate => candidate.score > 0);

    // 2. Apply Search Filter
    if (searchTerm) {
        const lowerSearchTerm = searchTerm.toLowerCase();
        recommended = recommended.filter(u => u.name.toLowerCase().includes(lowerSearchTerm));
    }

    // 3. Sort and Limit
    return recommended
      .sort((a, b) => b.score - a.score) 
      .slice(0, 5); 
  }, [currentUser, data, searchTerm]); 
  // ----------------------------------

  // --- HANDLERS ---
  const handleAcceptInvite = useCallback((id) => {
    // Add connection to current user
    setCurrentUser(prev => ({
        ...prev,
        connections: [...prev.connections, id]
    }));
    // Update data status to remove from invitations
    setData(prev => prev.map(u => 
        u.id === id ? { ...u, status: 'connected' } : u
    ));
    setActiveTab('connections');
  }, []);

  const handleIgnoreInvite = useCallback((id) => {
    // For simplicity, we just filter the user out of the data list permanently
    setData(prev => prev.filter(u => u.id !== id));
  }, []);
  
  const handleConnect = useCallback((id) => {
    // For simplicity, we immediately remove the card after sending request
    setData(prev => prev.filter(u => u.id !== id));
    alert(`Connection request sent to ${ALL_USERS_DATA.find(u => u.id === id)?.name}!`);
  }, []);

  // --- Helper Component for a User Card ---
  const UserCard = React.memo(({ person, actions, scoreText }) => (
    <div className="network-card">
      <div className="avatar-wrapper">
        <UserAvatar initials={person.name.charAt(0)} />
      </div>
      <h4>{person.name}</h4>
      <p className="role-text">{person.role || person.company}</p>
      <p className="score-text">{scoreText}</p>
      {actions && <div className="card-actions">{actions}</div>}
    </div>
  ));

  // --- RENDER CONTENT BASED ON TAB ---
  const renderContent = () => {
    const lowerSearchTerm = searchTerm.toLowerCase();
    
    if (activeTab === 'invitations') {
      const filteredInvitations = invitations.filter(u => 
        u.name.toLowerCase().includes(lowerSearchTerm)
      );

      return (
        <div className="network-section invitations-section">
          <h3>📥 Pending Invitations ({filteredInvitations.length})</h3>
          <div className="card-list">
            {filteredInvitations.length === 0 ? (
              <p className="empty-state">No pending invitations match "{searchTerm}".</p>
            ) : (
              filteredInvitations.map(person => (
                <UserCard
                  key={person.id}
                  person={person}
                  scoreText={`Wants to connect (from ${person.company})`}
                  actions={
                    <>
                      <button onClick={() => handleIgnoreInvite(person.id)} className="btn-ignore">Ignore</button>
                      <button onClick={() => handleAcceptInvite(person.id)} className="btn-accept">Accept</button>
                    </>
                  }
                />
              ))
            )}
          </div>
        </div>
      );
    }
    
    // Default to 'connections'
    const filteredConnections = connections.filter(u => 
      u.name.toLowerCase().includes(lowerSearchTerm)
    );

    return (
      <div className="network-section connections-section">
        <h3>🔗 My Connections ({filteredConnections.length} of {connections.length})</h3>
        <p className="section-note">Displaying connections matching "{searchTerm}".</p>
        <div className="card-list">
          {filteredConnections.length === 0 ? (
            <p className="empty-state">No connections match "{searchTerm}".</p>
          ) : (
            filteredConnections.map(person => (
              <UserCard 
                key={person.id} 
                person={person}
                scoreText={`Connected since 2024 (${person.role})`} // Simple static text for connected users
                actions={
                  <button 
                    onClick={() => alert(`Message ${person.name}...`)} 
                    className="btn-accept" // Use btn-accept style for primary action (Message)
                  >
                    Message
                  </button>
                }
              />
            ))
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="manage-network-container">
      {/* Header Section */}
      <header className="header-bar">
        <h2>Manage My Network</h2>
        <button onClick={onBack} className="btn-back">← Back</button>
      </header>

      {/* Main Content Area (Sidebar & Main Display) */}
      <div className="content-area">
        
        {/* Sidebar/Stats Section */}
        <div className="sidebar-panel">
          <h3>Network Overview</h3>
          <p className="connection-count">Total Connections: **{connections.length}**</p>
          
          <div className="tab-buttons">
            <button 
              onClick={() => setActiveTab('connections')} 
              className={activeTab === 'connections' ? 'active' : ''}
            >
              My Connections
            </button>
            <button 
              onClick={() => setActiveTab('invitations')} 
              className={activeTab === 'invitations' ? 'active' : ''}
            >
              Pending Invitations **({invitations.length})**
            </button>
          </div>
        </div>
        
        {/* Main Display Section */}
        <div className="main-display-panel">
          
          {/* ===== SEARCH BAR ===== */}
          <div className="search-bar-container">
            <input
              type="text"
              placeholder="Search by name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>
          <hr className="separator"/>
          
          {/* People You May Know - Filtered by Search Term */}
          <div className="network-section pykm-section">
            <h3>🌟 People You May Know (Top {peopleYouMayKnow.length})</h3>
            <p className="pykm-note">
              Recommendations based on mutual connections, school, and company.
            </p>
            <div className="card-list">
              {peopleYouMayKnow.length === 0 ? (
                <p className="empty-state">No relevant people found based on current algorithm or search term.</p>
              ) : (
                peopleYouMayKnow.map(person => (
                  <UserCard
                    key={person.id}
                    person={person}
                    scoreText={person.scoreText}
                    actions={
                      <button onClick={() => handleConnect(person.id)} className="btn-connect">
                        + Connect
                      </button>
                    }
                  />
                ))
              )}
          </div>
          <hr className="separator"/>
          </div>


          
          {/* Connections/Invitations List - Filtered by Search Term */}
          {renderContent()}
        </div>
      </div>
      
      {/* --- SIMULATED CSS CLASSES (Integrated for Demo) --- */}
      <style>{`
        .manage-network-container { padding: 2rem; background: #f3f2ef; min-height: 100vh; display: flex; flex-direction: column; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif; }
        .header-bar { background: #fff; padding: 1rem 1.5rem; border-radius: 8px; margin-bottom: 1.5rem; display: flex; justify-content: space-between; align-items: center; box-shadow: 0 1px 4px rgba(0,0,0,0.1); }
        .btn-back { background: #0A66C2; color: #fff; border: none; padding: 0.6rem 1.2rem; border-radius: 20px; cursor: pointer; font-weight: 600; transition: background 0.3s; }
        .btn-back:hover { background: #004182; }
        .content-area { display: flex; gap: 1.5rem; align-items: flex-start; }
        .sidebar-panel { flex: 0 0 250px; background: #fff; padding: 1.5rem; border-radius: 8px; box-shadow: 0 1px 4px rgba(0,0,0,0.1); position: sticky; top: 1.5rem; }
        .tab-buttons { margin-top: 1rem; }
        .tab-buttons button { display: flex; justify-content: space-between; width: 100%; text-align: left; padding: 0.75rem 0; background: none; border: none; cursor: pointer; color: #666; font-size: 1rem; border-radius: 0; }
        .tab-buttons button.active { font-weight: bold; color: #111; border-left: 2px solid #0A66C2; padding-left: 10px; }
        .connection-count { font-weight: 400; color: #666; }

        .main-display-panel { flex: 1; background: #fff; padding: 1.5rem 2rem; border-radius: 8px; box-shadow: 0 1px 4px rgba(0,0,0,0.1); }
        .search-bar-container { margin-bottom: 0.5rem; }
        .search-input { width: 100%; padding: 0.75rem 1rem; border: 1px solid #ccc; border-radius: 4px; font-size: 1rem; box-sizing: border-box; }
        .separator { border: 0; border-top: 1px solid #e1e1e1; margin: 1.5rem 0; }

        .network-section h3 { font-size: 1.2rem; color: #333; margin-top: 0; }
        .card-list { display: flex; gap: 1rem; flex-wrap: wrap; margin-top: 1rem; }
        .network-card { background: #fff; border: 1px solid #e1e1e1; padding: 1rem; border-radius: 8px; width: 230px; text-align: center; transition: box-shadow 0.2s ease; cursor: pointer; display: flex; flex-direction: column; align-items: center; }
        .network-card:hover { box-shadow: 0 4px 12px rgba(0,0,0,0.1); }
        .avatar-wrapper { margin-bottom: 0.5rem; }
        
        .role-text { color: #666; margin: 0.2rem 0 0.5rem; font-size: 0.9rem; }
        .score-text { font-size: 0.8rem; color: #0073B1; margin: 0 0 0.8rem; height: 32px; display: flex; align-items: center; text-align: center; justify-content: center; }
        .pykm-note { font-style: italic; color: #666; font-size: 0.9rem; margin-bottom: 1rem; }
        
        .card-actions { margin-top: auto; display: flex; justify-content: space-around; width: 100%; gap: 0.5rem; }
        .card-actions button { flex: 1; padding: 0.5rem; border-radius: 20px; font-weight: 600; cursor: pointer; transition: all 0.2s; }

        .btn-accept { background: #0A66C2; color: white; border: 1px solid #0A66C2; }
        .btn-accept:hover { background: #004182; }
        
        .btn-ignore, .btn-connect { background: #fff; color: #0A66C2; border: 1px solid #0A66C2; }
        .btn-ignore:hover, .btn-connect:hover { background: #e6f3ff; }
        
        .empty-state { padding: 1rem; border: 1px dashed #D1D5DB; border-radius: 5px; color: #6B7280; font-style: italic; text-align: center; margin-top: 1rem; }
      `}</style>
    </div>
  );
}