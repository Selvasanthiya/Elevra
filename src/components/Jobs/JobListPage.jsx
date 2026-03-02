// // src/components/Jobs/JobListPage.jsx
// import React from 'react';
// import JobCard from './JobCard';
// import { jobsData } from '../../utils/jobsData'; // Correct path to utils

// const JobListPage = () => {
//   return (
//     <div style={{ maxWidth: '800px', margin: '20px auto', padding: '0 15px' }}>
//       <h2 style={{ color: '#333' }}>Top Job Picks for You</h2>
//       {jobsData.map(job => (
//         <JobCard key={job.id} job={job} />
//       ))}
//     </div>
//   );
// };

// export default JobListPage;


// src/components/Jobs/JobListPage.jsx
import React from 'react';
import JobCard from './JobCard';
import { jobsData } from '../../utils/jobsData'; // Correct path to utils

// Accepts onSelectJob prop to handle click and switch view
const JobListPage = ({ onSelectJob }) => {
  return (
    <div style={{ maxWidth: '800px', margin: '20px auto', padding: '0 15px' }}>
      <h2 style={{ color: '#333' }}>Top Job Picks for You</h2>
      {jobsData.map(job => (
        <JobCard key={job.id} job={job} onSelectJob={onSelectJob} />
      ))}
    </div>
  );
};

export default JobListPage;