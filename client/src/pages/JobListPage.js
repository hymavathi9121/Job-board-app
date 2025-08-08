import JobList from '../components/JobList';

function JobListPage() {
  return (
    <div className="container">
      <h1 className="my-4 text-center">Available Jobs</h1>
      <JobList />
    </div>
  );
}

export default JobListPage;
