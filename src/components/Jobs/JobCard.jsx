// // src/components/Jobs/JobCard.jsx
// import React from 'react';
// import { Link } from 'react-router-dom';

// const JobCard = ({ job }) => {
//   // We use Link to navigate to the specific job details page
//   return (
//     <Link to={`/jobs/${job.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
//       <div style={{
//         border: '1px solid #ddd',
//         borderRadius: '8px',
//         padding: '15px',
//         margin: '10px 0',
//         backgroundColor: '#fff',
//         cursor: 'pointer',
//         transition: 'box-shadow 0.3s',
//         display: 'block', // Ensures the Link covers the whole card
//       }}>
//         <div style={{ display: 'flex', alignItems: 'center', marginBottom: '10px' }}>
//           <img src={job.logo} alt={`${job.company} logo`} style={{ width: '40px', height: '40px', marginRight: '10px', borderRadius: '4px' }} />
//           <div>
//             <h3 style={{ margin: '0', color: '#0073b1', fontSize: '18px', fontWeight: 'bold' }}>
//               {job.title}
//             </h3>
//             <p style={{ margin: '0', color: '#666', fontSize: '14px' }}>{job.company}</p>
//           </div>
//         </div>
//         <p style={{ margin: '5px 0', fontSize: '14px', color: '#444' }}>
//           {job.location} · **₹{job.salaryMin}/yr - ₹{job.salaryMax}/yr**
//         </p>
//         <p style={{ margin: '0', fontSize: '12px', color: '#999' }}>
//           {job.posted} · Easy Apply
//         </p>
//       </div>
//     </Link>
//   );
// };

// export default JobCard;



// import React from 'react';

// // Accepts onSelectJob prop to handle navigation
// const JobCard = ({ job, onSelectJob }) => {
//   return (
//     <div 
//       style={{
//         border: '1px solid #ddd',
//         borderRadius: '8px',
//         padding: '15px',
//         margin: '10px 0',
//         backgroundColor: '#fff',
//         cursor: 'pointer',
//         transition: 'box-shadow 0.3s',
//         display: 'block',
//       }}
//       onClick={() => onSelectJob(job.id)}
//     >
//       <div style={{ display: 'flex', alignItems: 'center', marginBottom: '10px' }}>
//         <img src={job.logo} alt={`${job.company} logo`} style={{ width: '40px', height: '40px', marginRight: '10px', borderRadius: '4px' }} />
//         <div>
//           <h3 style={{ margin: '0', color: '#0073b1', fontSize: '18px', fontWeight: 'bold' }}>
//             {job.title}
//           </h3>
//           <p style={{ margin: '0', color: '#666', fontSize: '14px' }}>{job.company}</p>
//         </div>
//       </div>
//       <p style={{ margin: '5px 0', fontSize: '14px', color: '#444' }}>
//         {job.location} · **₹{job.salaryMin}/yr - ₹{job.salaryMax}/yr**
//       </p>
//       <p style={{ margin: '0', fontSize: '12px', color: '#999' }}>
//         {job.posted} · Easy Apply
//       </p>
//     </div>
//   );
// };

// export default JobCard;


// src/components/Jobs/JobCard.jsx
import React from 'react';

const JobCard = ({ job, onSelectJob }) => {
  return (
    <div 
      style={{
        border: '1px solid #ddd',
        borderRadius: '8px',
        padding: '15px',
        margin: '10px 0',
        backgroundColor: '#fff',
        cursor: 'pointer',
        transition: 'box-shadow 0.3s',
        display: 'block',
        // Optional: Highlight if saved
        borderLeft: job.isSaved ? '5px solid #ff9900' : '1px solid #ddd',
      }}
      onClick={() => onSelectJob(job.id)}
    >
      <div style={{ display: 'flex', alignItems: 'center', marginBottom: '10px' }}>
        <img src={job.logo} alt={`${job.company} logo`} style={{ width: '40px', height: '40px', marginRight: '10px', borderRadius: '4px' }} />
        <div>
          <h3 style={{ margin: '0', color: '#0073b1', fontSize: '18px', fontWeight: 'bold' }}>
            {job.title}
          </h3>
          <p style={{ margin: '0', color: '#666', fontSize: '14px' }}>{job.company}</p>
        </div>
      </div>
      <p style={{ margin: '5px 0', fontSize: '14px', color: '#444' }}>
        {job.location} · **₹{job.salaryMin}/yr - ₹{job.salaryMax}/yr**
      </p>
      <p style={{ margin: '0', fontSize: '12px', color: '#999' }}>
        {job.posted} · Easy Apply {job.isSaved && ' (Saved)'}
      </p>
    </div>
  );
};

export default JobCard;