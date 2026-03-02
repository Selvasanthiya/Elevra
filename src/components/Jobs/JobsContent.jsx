// import React, { useState, useEffect, useCallback } from 'react'
// import { staticAllJobs } from '../../utils/mockData'

// export default function JobsContent({ onApply }){
//   const [searchTerm, setSearchTerm] = useState('')
//   const [location, setLocation] = useState('')
//   const [filteredJobs, setFilteredJobs] = useState(staticAllJobs)
//   const performSearch = useCallback(()=>{
//     const term = searchTerm.toLowerCase().trim()
//     const loc = location.toLowerCase().trim()
//     const results = staticAllJobs.filter(job=>{
//       const matchesTerm = !term || job.title.toLowerCase().includes(term) || job.company.toLowerCase().includes(term) || job.description.toLowerCase().includes(term)
//       const matchesLoc = !loc || job.location.toLowerCase().includes(loc)
//       return matchesTerm && matchesLoc
//     })
//     setFilteredJobs(results)
//   },[searchTerm, location])
//   useEffect(()=> setFilteredJobs(staticAllJobs),[])
//   return (
//     <div style={{ padding:'1rem' }}>
//       <h2>Job Listings</h2>
//       <div style={{ display:'flex', gap:'0.75rem', marginBottom:'1rem' }}>
//         <input placeholder="Search by title or company" value={searchTerm} onChange={(e)=>setSearchTerm(e.target.value)} style={{ padding:'0.6rem', borderRadius:'6px', border:'1px solid #D1D5DB', flexGrow:1 }} />
//         <input placeholder="Location" value={location} onChange={(e)=>setLocation(e.target.value)} style={{ padding:'0.6rem', borderRadius:'6px', border:'1px solid #D1D5DB', width:'180px' }} />
//         <button onClick={performSearch} style={{ background:'#4F46E5', color:'#fff', border:'none', padding:'0.6rem 0.9rem', borderRadius:'6px' }}>Find Jobs</button>
//       </div>
//       {filteredJobs.map(job=>(
//         <div key={job.id} style={{ background:'#fff', padding:'1rem', borderRadius:'8px', marginBottom:'0.75rem' }}>
//           <h3 style={{ margin:0 }}>{job.title}</h3>
//           <p style={{ color:'#4F46E5', fontWeight:600 }}>{job.company}</p>
//           <p style={{ color:'#6B7280' }}>{job.location} · {job.type}</p>
//           <p style={{ marginTop:'0.5rem' }}>Skills: {job.description}</p>
//           <div style={{ display:'flex', gap:'0.5rem', marginTop:'0.5rem' }}>
//             <button onClick={()=>alert('Saved (simulated)')} style={{ background:'#F3F4F6', border:'none', padding:'0.5rem', borderRadius:'6px' }}>Save</button>
//             <button onClick={()=>onApply(job.title)} style={{ background:'#4F46E5', color:'#fff', border:'none', padding:'0.5rem', borderRadius:'6px' }}>Easy Apply</button>
//           </div>
//         </div>
//       ))}
//     </div>
//   )
// }







import React, { useState } from 'react'
import JobApplicationPage from './JobApplicationPage'

export default function JobListingPage() {
  const [selectedJob, setSelectedJob] = useState(null)

  const jobs = [
    { id: 1, title: 'Frontend Developer', company: 'TechNova Pvt Ltd', location: 'Coimbatore' },
    { id: 2, title: 'Backend Engineer', company: 'InnovateX', location: 'Chennai' },
    { id: 3, title: 'UI/UX Designer', company: 'DesignPro', location: 'Bangalore' },
  ]

  if (selectedJob) {
    return (
      <JobApplicationPage 
        jobTitle={selectedJob.title} 
        onBack={() => setSelectedJob(null)} 
      />
    )
  }

  return (
    <div style={{ padding: '2rem', background: '#f3f4f6', minHeight: '100vh' }}>
      <h2 style={{ marginBottom: '1rem', color: '#1F2937' }}>Available Jobs</h2>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem' }}>
        {jobs.map(job => (
          <div 
            key={job.id}
            style={{
              background: '#fff',
              borderRadius: '8px',
              padding: '1.5rem',
              width: '260px',
              boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
              transition: 'transform 0.2s ease',
            }}
            onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.03)')}
            onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
          >
            <h3 style={{ margin: '0 0 0.5rem 0', color: '#2563EB' }}>{job.title}</h3>
            <p style={{ margin: '0', color: '#374151' }}>{job.company}</p>
            <p style={{ margin: '0.3rem 0 1rem 0', color: '#6B7280' }}>{job.location}</p>
            <button 
              onClick={() => setSelectedJob(job)}
              style={{
                background: '#10B981',
                color: '#fff',
                border: 'none',
                padding: '0.6rem 1rem',
                borderRadius: '6px',
                cursor: 'pointer',
                fontWeight: '600'
              }}
            >
              Apply Now
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
