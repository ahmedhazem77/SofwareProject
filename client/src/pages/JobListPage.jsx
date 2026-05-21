import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import JobCard from "../components/JobCard";
import { useAuth } from "../context/useAuth";
import { getJobs, getSavedJobs } from "../services/jobsService";

const JOB_TYPES = ["", "full-time", "part-time", "internship"];
const JOB_STATUSES = ["", "open", "closed"];
const PAGE_SIZE = 9;

const emptyFilters = {
  keyword: "",
  location: "",
  type: "",
  status: "",
};

export default function JobListPage() {
  const { user, isAuthenticated } = useAuth();
  const [filters, setFilters] = useState(emptyFilters);
  const [appliedFilters, setAppliedFilters] = useState(emptyFilters);
  const [page, setPage] = useState(1);
  const [jobs, setJobs] = useState([]);
  const [total, setTotal] = useState(0);
  const [savedIds, setSavedIds] = useState(() => new Set());
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    (async () => {
      if (!isAuthenticated || user?.role !== "jobSeeker") {
        if (!cancelled) {
          setSavedIds(new Set());
        }
        return;
      }

      try {
        const data = await getSavedJobs();
        if (!cancelled) {
          setSavedIds(new Set((data.jobs || []).map((job) => job._id)));
        }
      } catch {
        if (!cancelled) {
          setSavedIds(new Set());
        }
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [isAuthenticated, user?.role]);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      setLoading(true);
      setError("");

      try {
        const params = {
          page,
          limit: PAGE_SIZE,
        };

        if (appliedFilters.keyword.trim()) {
          params.keyword = appliedFilters.keyword.trim();
        }
        if (appliedFilters.location.trim()) {
          params.location = appliedFilters.location.trim();
        }
        if (appliedFilters.type) {
          params.type = appliedFilters.type;
        }
        if (appliedFilters.status) {
          params.status = appliedFilters.status;
        }

        const data = await getJobs(params);
        if (!cancelled) {
          setJobs(data.jobs || []);
          setTotal(data.total || 0);
        }
      } catch (err) {
        if (!cancelled) {
          setJobs([]);
          setTotal(0);
          setError(err.message || "Failed to load jobs.");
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
  }, [appliedFilters, page]);

  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  const handleFilterSubmit = (event) => {
    event.preventDefault();
    setPage(1);
    setAppliedFilters(filters);
  };

  const handleSaveToggle = (jobId, saved) => {
    setSavedIds((prev) => {
      const next = new Set(prev);
      if (saved) {
        next.add(jobId);
      } else {
        next.delete(jobId);
      }
      return next;
    });
  };

  return (
    <div className="page jobs-page">
      <header className="page-header">
        <h1>Browse Jobs</h1>
        <p>Find internships and roles across GIU Nexus.</p>
        {isAuthenticated && user?.role === "jobSeeker" && (
          <Link to="/jobs/saved" className="text-link">
            View saved jobs
          </Link>
        )}
      </header>

      <form className="filters-form" onSubmit={handleFilterSubmit}>
        <input
          type="search"
          placeholder="Keyword (title, company, description)"
          value={filters.keyword}
          onChange={(e) =>
            setFilters((prev) => ({ ...prev, keyword: e.target.value }))
          }
        />
        <input
          type="text"
          placeholder="Location"
          value={filters.location}
          onChange={(e) =>
            setFilters((prev) => ({ ...prev, location: e.target.value }))
          }
        />
        <select
          value={filters.type}
          onChange={(e) =>
            setFilters((prev) => ({ ...prev, type: e.target.value }))
          }
        >
          <option value="">All types</option>
          {JOB_TYPES.filter(Boolean).map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
        <select
          value={filters.status}
          onChange={(e) =>
            setFilters((prev) => ({ ...prev, status: e.target.value }))
          }
        >
          <option value="">All statuses</option>
          {JOB_STATUSES.filter(Boolean).map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>
        <button type="submit" className="btn-primary">
          Apply filters
        </button>
      </form>

      {loading && <p className="status-message">Loading jobs…</p>}
      {error && <p className="status-message error">{error}</p>}

      {!loading && !error && jobs.length === 0 && (
        <p className="status-message">No jobs match your filters.</p>
      )}

      {!loading && !error && jobs.length > 0 && (
        <>
          <p className="results-count">
            Showing {jobs.length} of {total} jobs
          </p>
          <div className="job-grid">
            {jobs.map((job) => (
              <JobCard
                key={job._id}
                job={job}
                isSaved={savedIds.has(job._id)}
                onSaveToggle={handleSaveToggle}
              />
            ))}
          </div>

          <div className="pagination">
            <button
              type="button"
              disabled={page <= 1}
              onClick={() => setPage((p) => p - 1)}
            >
              Previous
            </button>
            <span>
              Page {page} of {totalPages}
            </span>
            <button
              type="button"
              disabled={page >= totalPages}
              onClick={() => setPage((p) => p + 1)}
            >
              Next
            </button>
          </div>
        </>
      )}
    </div>
  );
}
