// // src/components/Jobs/JobDetail.jsx
// import React from 'react';

// // Styling (use the same styles as previous response for consistency)
// const buttonStyle = {
//   padding: '12px 20px',
//   borderRadius: '25px',
//   fontWeight: 'bold',
//   cursor: 'pointer',
//   textAlign: 'center',
//   marginRight: '10px',
//   minWidth: '120px',
// };
// const easyApplyStyle = { ...buttonStyle, backgroundColor: '#0073b1', color: 'white', border: 'none' };
// const saveStyle = { ...buttonStyle, backgroundColor: 'white', color: '#0073b1', border: '1px solid #0073b1' };
// const detailCardStyle = { backgroundColor: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 4px 8px rgba(0,0,0,0.1)' };
// const aiFeatureButtonStyle = { ...saveStyle, padding: '10px 15px', border: '1px solid #ff9900', color: '#ff9900', display: 'flex', alignItems: 'center' }


// const JobDetail = ({ job, onBack }) => {
//   if (!job) {
//     return <div style={{ padding: '20px', textAlign: 'center' }}>Job details not found.</div>;
//   }

//   return (
//     <div style={detailCardStyle}>
//       <button 
//         onClick={onBack} 
//         style={{ marginBottom: '20px', padding: '8px 15px', border: '1px solid #ccc', borderRadius: '5px', background: '#f5f5f5', cursor: 'pointer' }}
//       >
//         ← Back to Job List
//       </button>

//       {/* Company and Title Section */}
//       <div style={{ display: 'flex', alignItems: 'center', marginBottom: '15px' }}>
//         <img src={job.logo} alt={`${job.company} logo`} style={{ width: '50px', height: '50px', marginRight: '15px', borderRadius: '6px' }} />
//         <div>
//           <h1 style={{ margin: '0', fontSize: '28px', color: '#333' }}>{job.title}</h1>
//           <p style={{ margin: '5px 0 0', color: '#666', fontSize: '16px' }}>{job.company}</p>
//         </div>
//       </div>

//       {/* ... Rest of the Job Detail content (same as previous response) ... */}
//       <p style={{ margin: '0 0 10px', color: '#444', fontSize: '14px' }}>
//         {job.location} · **{job.posted}** · **{job.applicants} applicants**
//       </p>

//       <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '20px' }}>
//         <span style={{ border: '1px solid #ccc', padding: '5px 10px', borderRadius: '15px', fontSize: '14px' }}>
//           **₹{job.salaryMin}/yr – ₹{job.salaryMax}/yr**
//         </span>
//         <span style={{ border: '1px solid #ccc', padding: '5px 10px', borderRadius: '15px', fontSize: '14px' }}>
//           {job.workMode}
//         </span>
//         <span style={{ border: '1px solid #ccc', padding: '5px 10px', borderRadius: '15px', fontSize: '14px' }}>
//           {job.type}
//         </span>
//       </div>

//       <div style={{ marginBottom: '30px', display: 'flex' }}>
//         <button style={easyApplyStyle}>Easy Apply</button>
//         <button style={saveStyle}>Save</button>
//       </div>

//       <hr style={{ border: 'none', borderTop: '1px solid #eee', margin: '20px 0' }} />

//       <h2 style={{ fontSize: '20px', color: '#333' }}>Use AI to assess how you fit</h2>
//       <p style={{ color: '#666', fontSize: '14px' }}>Get AI-powered advice on this job and more exclusive features with Premium. Try Premium for ₹0</p>
//       <div style={{ display: 'flex', flexWrap: 'wrap', gap: '15px', marginTop: '15px' }}>
//         <button style={aiFeatureButtonStyle}>
//           <span role="img" aria-label="sparkle" style={{ marginRight: '5px' }}>✨</span> Show match details
//         </button>
//         <button style={aiFeatureButtonStyle}>
//           <span role="img" aria-label="sparkle" style={{ marginRight: '5px' }}>✨</span> Practice an interview
//         </button>
//       </div>

//       <hr style={{ border: 'none', borderTop: '1px solid #eee', margin: '20px 0' }} />
//       <h2 style={{ fontSize: '20px', color: '#333' }}>See how you compare to {job.applicants} applicants</h2>
//       <p style={{ color: '#666', fontSize: '14px' }}>Access exclusive applicant insights, see jobs where you have the highest chance of hearing back, and more.</p>
//       <button style={{ ...aiFeatureButtonStyle, marginTop: '10px' }}>
//           <span role="img" aria-label="orange square" style={{ marginRight: '5px' }}>🟧</span> Try Premium for ₹0
//       </button>

//     </div>
//   );
// };

// export default JobDetail;



// src/components/Jobs/JobDetail.jsx
import React from 'react';

// --- STYLING (Kept the same for consistency) ---
const buttonStyle = {
  padding: '12px 20px',
  borderRadius: '25px',
  fontWeight: 'bold',
  cursor: 'pointer',
  textAlign: 'center',
  marginRight: '10px',
  minWidth: '120px',
};
const detailCardStyle = { 
  backgroundColor: 'white', 
  padding: '20px', 
  borderRadius: '8px', 
  boxShadow: '0 4px 8px rgba(0,0,0,0.1)' 
};
const aiFeatureButtonStyle = { 
    padding: '10px 15px', 
    border: '1px solid #ff9900', 
    color: '#ff9900', 
    display: 'flex', 
    alignItems: 'center',
    background: 'white',
    borderRadius: '25px',
    fontWeight: 'bold',
    cursor: 'pointer',
    marginRight: '10px',
};


const JobDetail = ({ job, onBack, onToggleSave, onEasyApply }) => {
  if (!job) {
    return <div style={{ padding: '20px', textAlign: 'center' }}>Job details not found.</div>;
  }
  
  // Dynamic button styles based on saved state
  const easyApplyStyle = { ...buttonStyle, backgroundColor: '#0073b1', color: 'white', border: 'none' };
  const saveStyle = { 
    ...buttonStyle, 
    backgroundColor: job.isSaved ? '#f5f5f5' : 'white', 
    color: job.isSaved ? '#333' : '#0073b1', 
    border: job.isSaved ? '1px solid #999' : '1px solid #0073b1',
  };

  return (
    <div style={detailCardStyle}>
      {/* ⭐️ FUNCTIONAL: Back Button */}
      <button 
        onClick={onBack} 
        style={{ marginBottom: '20px', padding: '8px 15px', border: '1px solid #ccc', borderRadius: '5px', background: '#f5f5f5', cursor: 'pointer' }}
      >
        ← Back to Job List
      </button>

      {/* Title and Metadata */}
      <div style={{ display: 'flex', alignItems: 'center', marginBottom: '15px' }}>
        <img src={job.logo} alt={`${job.company} logo`} style={{ width: '50px', height: '50px', marginRight: '15px', borderRadius: '6px' }} />
        <div>
          <h1 style={{ margin: '0', fontSize: '28px', color: '#333' }}>{job.title}</h1>
          <p style={{ margin: '5px 0 0', color: '#666', fontSize: '16px' }}>{job.company}</p>
        </div>
      </div>

      <p style={{ margin: '0 0 10px', color: '#444', fontSize: '14px' }}>
        {job.location} · **{job.posted}** · **{job.applicants} applicants**
      </p>

      {/* Tags */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '20px' }}>
        <span style={{ border: '1px solid #ccc', padding: '5px 10px', borderRadius: '15px', fontSize: '14px' }}>
          **₹{job.salaryMin}/yr – ₹{job.salaryMax}/yr**
        </span>
        <span style={{ border: '1px solid #ccc', padding: '5px 10px', borderRadius: '15px', fontSize: '14px' }}>
          {job.workMode}
        </span>
        <span style={{ border: '1px solid #ccc', padding: '5px 10px', borderRadius: '15px', fontSize: '14px' }}>
          {job.type}
        </span>
      </div>

      {/* ⭐️ FUNCTIONAL: Apply/Save Buttons */}
      <div style={{ marginBottom: '30px', display: 'flex' }}>
        <button 
          style={easyApplyStyle}
          onClick={() => onEasyApply(job.title)}
        >
          Easy Apply
        </button>
        <button 
          style={saveStyle}
          onClick={() => onToggleSave(job.id)}
        >
          {job.isSaved ? '✅ Saved' : 'Save'}
        </button>
      </div>

      <hr style={{ border: 'none', borderTop: '1px solid #eee', margin: '20px 0' }} />

      {/* AI Features Section (Simulated Clicks) */}
      <h2 style={{ fontSize: '20px', color: '#333' }}>Use AI to assess how you fit</h2>
      <p style={{ color: '#666', fontSize: '14px' }}>Get AI-powered advice on this job and more exclusive features with Premium. Try Premium for ₹0</p>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '15px', marginTop: '15px' }}>
        <button 
          style={aiFeatureButtonStyle}
          onClick={() => alert('Feature: Show Match Details (Requires Premium)')}
        >
          <span role="img" aria-label="sparkle" style={{ marginRight: '5px' }}>✨</span> Show match details
        </button>
        <button 
          style={aiFeatureButtonStyle}
          onClick={() => alert('Feature: Practice an Interview (Requires Premium)')}
        >
          <span role="img" aria-label="sparkle" style={{ marginRight: '5px' }}>✨</span> Practice an interview
        </button>
      </div>

      {/* Applicant Comparison Section (Simulated Clicks) */}
      <hr style={{ border: 'none', borderTop: '1px solid #eee', margin: '20px 0' }} />
      <h2 style={{ fontSize: '20px', color: '#333' }}>See how you compare to {job.applicants} applicants</h2>
      <p style={{ color: '#666', fontSize: '14px' }}>Access exclusive applicant insights, see jobs where you have the highest chance of hearing back, and more.</p>
      <button 
        style={{ ...aiFeatureButtonStyle, marginTop: '10px' }}
        onClick={() => alert('Feature: Try Premium for Applicant Insights (Simulated)')}
      >
          <span role="img" aria-label="orange square" style={{ marginRight: '5px' }}>🟧</span> Try Premium for ₹0
      </button>
    </div>
  );
};

export default JobDetail;