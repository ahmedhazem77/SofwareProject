import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import HomePage from "./pages/HomePage";
import JobListPage from "./pages/JobListPage";
import JobDetailPage from "./pages/JobDetailPage";
import SavedJobsPage from "./pages/SavedJobsPage";
import "./styles/jobs.css";

function App() {
  return (
    <BrowserRouter>
      <nav className="app-nav">
        <Link to="/" className="brand">
          GIU Nexus
        </Link>
        <Link to="/">Home</Link>
        <Link to="/jobs">Jobs</Link>
        <Link to="/jobs/saved">Saved</Link>
      </nav>

      <main className="app-main">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/jobs" element={<JobListPage />} />
          <Route path="/jobs/saved" element={<SavedJobsPage />} />
          <Route path="/jobs/:id" element={<JobDetailPage />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;
