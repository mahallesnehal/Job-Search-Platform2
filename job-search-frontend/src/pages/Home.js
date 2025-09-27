import React, { useEffect, useState } from 'react';
import { API } from '../api/api';

function Home() {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    API.get('/').then(res => setJobs(res.data));
  }, []);

  return (
    <div>
      <h1>Job List</h1>
      <ul>
        {jobs.map(job => <li key={job.id}>{job.title} at {job.company}</li>)}
      </ul>
    </div>
  );
}

export default Home;