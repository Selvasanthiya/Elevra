// src/components/Jobs/JobDetailsPage.jsx
import React from 'react';
import { useParams } from 'react-router-dom';
import JobDetail from './JobDetail';
import { jobsData } from '../../utils/jobsData'; // Correct path to utils

const JobDetailsPage = () => {
  // Use useParams to get the 'jobId' from the URL (e.g., from /jobs/1)
  const { jobId } = useParams();
  
  // Find the job using the ID
  const job = jobsData.find(j => j.id === jobId);

  return (
    <div style={{ maxWidth: '800px', margin: '20px auto', padding: '0 15px' }}>
      <JobDetail job={job} />
    </div>
  );
};

export default JobDetailsPage;