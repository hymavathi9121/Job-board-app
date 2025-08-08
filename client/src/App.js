import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import JobListPage from './pages/JobListPage';
import ApplyFormPage from './pages/ApplyFormPage';
import { JobProvider } from './context/JobContext';
import './styles/global.css';

function App() {
  return (
    <JobProvider>
      <Router>
        {/* Navbar */}
        <nav className="navbar navbar-expand-lg">
          <div className="container">
            <Link className="navbar-brand" to="/">Job Board</Link>
            <button
              className="navbar-toggler"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#navbarNav"
              aria-controls="navbarNav"
              aria-expanded="false"
              aria-label="Toggle navigation"
            >
              <span className="navbar-toggler-icon"></span>
            </button>
            <div className="collapse navbar-collapse" id="navbarNav">
              <ul className="navbar-nav ms-auto">
                <li className="nav-item">
                  <Link className="nav-link" to="/">Jobs</Link>
                </li>
              </ul>
            </div>
          </div>
        </nav>

        {/* Main Routes */}
        <Routes>
          <Route path="/" element={<JobListPage />} />
          <Route path="/apply/:jobId" element={<ApplyFormPage />} />
        </Routes>
      </Router>
    </JobProvider>
  );
}

export default App;
