import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import JobCard from "../components/JobCard";
import { getSavedJobs } from "../services/jobsService";

export default function SavedJobsPage() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    (async () => {
      setLoading(true);
      setError("");

      try {
        const data = await getSavedJobs();
        if (!cancelled) {
          setJobs(data.jobs || []);
        }
      } catch (err) {
        if (!cancelled) {
          setJobs([]);
          setError(err.message || "Failed to load saved jobs.");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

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
