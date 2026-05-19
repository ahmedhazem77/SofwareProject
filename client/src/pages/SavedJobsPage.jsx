import { useCallback, useEffect, useState } from "react";
import { Link, Navigate } from "react-router-dom";
import JobCard from "../components/JobCard";
import { useAuth } from "../context/AuthContext";
import { getSavedJobs } from "../services/jobsService";

export default function SavedJobsPage() {
  const { user, isAuthenticated } = useAuth();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadSavedJobs = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const data = await getSavedJobs();
      setJobs(data.jobs || []);
    } catch (err) {
      setJobs([]);
      setError(err.response?.data?.message || "Failed to load saved jobs.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (isAuthenticated && user?.role === "jobSeeker") {
      loadSavedJobs();
    } else {
      setLoading(false);
    }
  }, [isAuthenticated, user?.role, loadSavedJobs]);

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (user?.role !== "jobSeeker") {
    return (
      <div className="page saved-jobs-page">
        <p className="status-message error">
          Only job seekers can view saved jobs.
        </p>
        <Link to="/jobs" className="text-link">
          Browse jobs
        </Link>
      </div>
    );
  }

  const handleRemoved = (jobId) => {
    setJobs((prev) => prev.filter((job) => job._id !== jobId));
  };

  return (
    <div className="page saved-jobs-page">
      <header className="page-header">
        <h1>Saved Jobs</h1>
        <Link to="/jobs" className="text-link">
          Browse more jobs
        </Link>
      </header>

      {loading && <p className="status-message">Loading saved jobs…</p>}
      {error && <p className="status-message error">{error}</p>}

      {!loading && !error && jobs.length === 0 && (
        <p className="status-message">
          You have not saved any jobs yet.{" "}
          <Link to="/jobs" className="text-link">
            Start browsing
          </Link>
        </p>
      )}

      {!loading && !error && jobs.length > 0 && (
        <div className="job-grid">
          {jobs.map((job) => (
            <JobCard
              key={job._id}
              job={job}
              isSaved
              onSaveToggle={(jobId, saved) => {
                if (!saved) {
                  handleRemoved(jobId);
                }
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
