import { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import { JobContext } from '../context/JobContext';
import '../styles/joblist.css';


function JobList() {
  const { jobs } = useContext(JobContext);
  const [search, setSearch] = useState('');

  // Filter jobs based on search input
  const filteredJobs = jobs.filter(job =>
    job.title.toLowerCase().includes(search.toLowerCase()) ||
    job.location.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container mt-5">
      <h2>Job Listings</h2>

      {/* Search Input */}
      <input
        className="form-control mb-3"
        placeholder="Search by title or location"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Job Cards */}
      <div className="row">
        {filteredJobs.length > 0 ? (
          filteredJobs.map(job => (
            <div className="col-md-4 mb-4" key={job._id}>
              <div className="card h-100 shadow-sm">
                <div className="card-body">
                  <h5 className="card-title">{job.title}</h5>
                  <h6 className="card-subtitle mb-2 text-muted">{job.company}</h6>
                  <p className="card-text">{job.location}</p>
                  <p className="card-text">{job.description.slice(0, 100)}...</p>
                  <Link to={`/apply/${job._id}`} className="btn btn-primary">
                    Apply
                  </Link>
                </div>
              </div>
            </div>
          ))
        ) : (
          <p>No jobs found.</p>
        )}
      </div>
    </div>
  );
}

export default JobList;
