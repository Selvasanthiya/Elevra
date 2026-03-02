// // src/components/Jobs/JobApplicationPage.jsx
// import React from 'react';
// import { Routes, Route } from 'react-router-dom';
// import JobListPage from './JobListPage';
// import JobDetailsPage from './JobDetailsPage';

// const JobApplicationPage = () => {
//   return (
//     // The Routes here handle the sub-paths of /jobs
//     <Routes>
//       {/* Path: /jobs/ (or /jobs/) -> Shows the list of jobs */}
//       <Route path="/" element={<JobListPage />} /> 
      
//       {/* Path: /jobs/:jobId (e.g., /jobs/1) -> Shows the specific job details */}
//       <Route path="/:jobId" element={<JobDetailsPage />} />
//     </Routes>
//   );
// };

// export default JobApplicationPage;



// // src/components/Jobs/JobApplicationPage.jsx (Previously JobsContent/JobApplicationPage)
// import React, { useState } from 'react';
// import JobListPage from './JobListPage';
// import JobDetail from './JobDetail';
// import { jobsData } from '../../utils/jobsData'; // Correct path to utils

// const JobApplicationPage = () => {
//   // State to hold the ID of the currently selected job
//   const [selectedJobId, setSelectedJobId] = useState(null);

//   const handleSelectJob = (jobId) => {
//     setSelectedJobId(jobId);
//   };

//   const handleBackToList = () => {
//     setSelectedJobId(null);
//   };

//   // Find the selected job object from the data
//   const selectedJob = jobsData.find(j => j.id === selectedJobId);

//   // Render logic based on the internal state
//   return (
//     <div style={{ backgroundColor: '#f3f2ef', minHeight: 'calc(100vh - 60px)' }}> 
//       {/* 60px is an assumption for header height */}
      
//       {selectedJobId ? (
//         // 1. SHOW JOB DETAILS
//         <JobDetail 
//           job={selectedJob} 
//           onBack={handleBackToList}
//         />
//       ) : (
//         // 2. SHOW JOB LIST
//         <JobListPage 
//           onSelectJob={handleSelectJob} 
//         />
//       )}
//     </div>
//   );
// };

// export default JobApplicationPage;

import React, { useState } from 'react';
import JobListPage from './JobListPage';
import JobDetail from './JobDetail';
import { jobsData as initialJobsData } from '../../utils/jobsData';

const JobApplicationPage = () => {
  // Use local state for jobsData so we can update the 'isSaved' status
  const [jobs, setJobs] = useState(initialJobsData);
  const [selectedJobId, setSelectedJobId] = useState(null);

  const handleSelectJob = (jobId) => {
    setSelectedJobId(jobId);
  };

  const handleBackToList = () => {
    setSelectedJobId(null);
  };

  // ⭐️ FUNCTIONALITY: Toggle the saved status of a job
  const handleToggleSave = (jobId) => {
    setJobs(prevJobs => 
      prevJobs.map(job => 
        job.id === jobId ? { ...job, isSaved: !job.isSaved } : job
      )
    );
  };
  
  // ⭐️ FUNCTIONALITY: Simulate "Easy Apply"
  const handleEasyApply = (jobTitle) => {
    alert(`✅ Application submitted for: ${jobTitle}! (Simulated)`);
  };

  const selectedJob = jobs.find(j => j.id === selectedJobId);

  return (
    <div style={{ backgroundColor: '#f3f2ef', minHeight: 'calc(100vh - 60px)' }}> 
      
      {selectedJobId ? (
        // 1. SHOW JOB DETAILS
        <JobDetail 
          job={selectedJob} 
          onBack={handleBackToList}
          onToggleSave={handleToggleSave}
          onEasyApply={handleEasyApply}
        />
      ) : (
        // 2. SHOW JOB LIST
        <JobListPage 
          jobs={jobs} // Pass the state-managed jobs list
          onSelectJob={handleSelectJob} 
        />
      )}
    </div>
  );
};

export default JobApplicationPage;