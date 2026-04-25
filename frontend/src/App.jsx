import { useEffect, useState } from 'react';

function App() {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    fetch('http://localhost:5000/jobs')
      .then(res => res.json())
      .then(setJobs);
  }, []);

  return (
    <div>
      <h1>HustleBridge</h1>
      {jobs.map(job => (
        <div key={job._id}>
          <h3>{job.title}</h3>
          <p>KES {job.price}</p>
        </div>
      ))}
    </div>
  );
}

export default App;
