// src/components/Profile/ProfileContent.jsx
import React from 'react'
import { BookOpen, Briefcase, Grid, GraduationCap, Link, BarChart3, Image } from 'lucide-react'
import UserAvatar from '../shared/UserAvatar' 

// Reusable Section Component
const ProfileSection = ({ title, children, Icon, onEdit }) => (
  <div style={{ background:'#fff', padding:'1rem', borderRadius:'8px', marginBottom:'1rem' }}>
    <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
      <h3 style={{ display:'flex', alignItems:'center', gap:'0.5rem' }}><Icon size={20} /> {title}</h3>
      <button onClick={onEdit} style={{ background:'transparent', border:'none', color:'#4F46E5', cursor: 'pointer', fontWeight: 600 }}>Edit</button>
    </div>
    {children}
  </div>
)

// Helper Component for Metrics
const MetricItem = ({ count, label, Icon }) => (
    <div style={{ textAlign: 'center', flexGrow: 1, padding: '0.5rem', borderRight: '1px solid #E5E7EB' }}>
        <Icon size={20} color="#4F46E5" />
        <div style={{ fontWeight: 700, fontSize: '1.2rem', margin: '0.2rem 0' }}>{count}</div>
        <div style={{ color: '#6B7280', fontSize: '0.8rem' }}>{label}</div>
    </div>
)


export default function ProfileContent({ userData, setUserData }){ // Receives setter function

    // ⭐️ FUNCTIONALITY: Editable Header 
    const handleEditHeader = () => {
        const newTitle = prompt("Edit your professional title:", userData.title);
        const newLocation = prompt("Edit your location (City, Country):", userData.location);
        
        if (newTitle !== null && newLocation !== null) {
            setUserData(prev => ({ 
                ...prev, 
                title: newTitle, 
                location: newLocation 
            }));
        }
    };
    
    // ⭐️ FUNCTIONALITY: Editable Summary
    const handleEditSummary = () => {
        const newSummary = prompt("Edit your professional summary:", userData.summary);
        
        if (newSummary !== null) { 
            setUserData(prev => ({ ...prev, summary: newSummary }));
        }
    };
    
    // ⚠️ Fallback for complex array sections
    const handleEditComplexSection = (sectionName) => {
        alert(`The 'Edit' button for ${sectionName} is functional but requires a dedicated form to manage the list data (e.g., adding a new education entry).`);
    };

    const skillsToDisplay = userData.technicalSkills || "";

    return (
        <div style={{ padding:'1rem', maxWidth: '800px', margin: '0 auto' }}>
          
          {/* 1. HEADER SECTION (Editable) */}
          <div style={{ background:'#fff', padding:'1.5rem', borderRadius:'8px', textAlign:'center', marginBottom:'1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                <button onClick={handleEditHeader} style={{ background:'transparent', border:'none', color:'#4F46E5', cursor: 'pointer', fontSize: '0.9rem', padding: '0 0 0.5rem' }}>Edit Header</button>
            </div>
            <UserAvatar initials={userData.name.split(' ').map(n=>n[0]).join('').toUpperCase()} size="4rem" color="#10B981" />
            <h2 style={{ margin:'0.5rem 0' }}>{userData.name}</h2> 
            <p style={{ color:'#4B5563' }}>{userData.title}</p>
            <p style={{ color:'#6B7280' }}>{userData.location} · {userData.connections} connections</p>
          </div>
          
          {/* 2. RESUME LINK */}
          {userData.resumeLink && (
            <ProfileSection title="Resume" Icon={Link} onEdit={() => handleEditComplexSection('Resume Link')}>
                <a href={userData.resumeLink} target="_blank" rel="noopener noreferrer" 
                   style={{ color:'#4F46E5', textDecoration:'none', fontWeight: 600 }}>
                    View Resume
                </a>
            </ProfileSection>
          )}

          {/* 3. SUMMARY SECTION (Editable) */}
          <ProfileSection 
            title="Summary" 
            Icon={BookOpen} 
            onEdit={handleEditSummary} 
          >
            <p style={{ color:'#374151' }}>{userData.summary}</p>
          </ProfileSection>

          {/* 4. EDUCATION SECTION */}
          <ProfileSection title="Education" Icon={GraduationCap} onEdit={() => handleEditComplexSection('Education')}>
             {userData.education.map(edu=>(
              <div key={edu.id} style={{ borderLeft:'3px solid #E5E7EB', paddingLeft:'1rem', marginBottom:'0.75rem' }}>
                <div style={{ fontWeight:700 }}>{edu.degree}</div>
                <div style={{ color:'#4F46E5' }}>{edu.institution}</div>
                <div style={{ color:'#6B7280' }}>{edu.years}</div>
              </div>
            ))}
          </ProfileSection>

          {/* 5. EXPERIENCE SECTION */}
          <ProfileSection title="Experience" Icon={Briefcase} onEdit={() => handleEditComplexSection('Experience')}>
            {userData.experience.map(exp=>(
              <div key={exp.id} style={{ borderLeft:'3px solid #E5E7EB', paddingLeft:'1rem', marginBottom:'0.75rem' }}>
                <div style={{ fontWeight:700 }}>{exp.role}</div>
                <div style={{ color:'#4F46E5' }}>{exp.company}</div>
                <div style={{ color:'#6B7280' }}>{exp.years}</div>
                <div style={{ color:'#4B5563' }}>{exp.description}</div>
              </div>
            ))}
          </ProfileSection>

          {/* 6. SKILLS SECTION (Technical Skills) */}
          <ProfileSection title="Technical Skills" Icon={Grid} onEdit={() => handleEditComplexSection('Technical Skills')}>
            <div style={{ display:'flex', gap:'0.5rem', flexWrap:'wrap' }}>
              {skillsToDisplay.split(', ').map((s,i)=>(<span key={i} style={{ background:'#EEF2FF', padding:'0.4rem 0.8rem', borderRadius:'9999px', color:'#4F46E5' }}>{s}</span>))}
            </div>
          </ProfileSection>
          
          {/* 7. ACTIVITY & IMPRESSIONS SECTION */}
          <ProfileSection title="Activity & Performance" Icon={BarChart3} onEdit={() => handleEditComplexSection('Activity')}>
            <div style={{ display: 'flex', border: '1px solid #E5E7EB', borderRadius: '4px', overflow: 'hidden' }}>
                <MetricItem count={userData.activity.followers} label="Followers" Icon={GraduationCap} />
                <MetricItem count={userData.activity.totalImpressions.toLocaleString()} label="Post Impressions" Icon={BarChart3} />
                <MetricItem count={userData.activity.images} label="Images" Icon={Image} />
            </div>
            
            <h4 style={{ marginTop: '1.5rem', marginBottom: '0.5rem' }}>Recent Posts</h4>
            {userData.activity.posts.slice(0, 2).map(post => (
                <div key={post.id} style={{ border: '1px solid #F3F4F6', padding: '0.75rem', borderRadius: '4px', marginBottom: '0.5rem', fontSize: '0.9rem' }}>
                    <p style={{ margin: '0 0 0.5rem', color: '#374151' }}>{post.content}</p>
                    <div style={{ color: '#6B7280', fontSize: '0.8rem' }}>
                        Impressions: {post.impressions} · Likes: {post.likes}
                    </div>
                </div>
            ))}
            <button onClick={() => alert('Viewing all user posts...')} style={{ background:'transparent', border:'none', color:'#4F46E5', marginTop: '0.5rem', cursor: 'pointer' }}>
                See All Activity
            </button>
          </ProfileSection>
        </div>
      )
}
