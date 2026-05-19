import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import JobCard from "../components/JobCard";
import { useAuth } from "../context/AuthContext";
import { getJobs, getRecommendedJobs, getSavedJobs } from "../services/jobsService";

const TRENDING_LIMIT = 6;
const RECOMMENDED_LIMIT = 6;

export default function HomePage() {
  const { user, isAuthenticated } = useAuth();
  const [trendingJobs, setTrendingJobs] = useState([]);
  const [recommendedJobs, setRecommendedJobs] = useState([]);
  const [savedIds, setSavedIds] = useState(() => new Set());
  const [trendingLoading, setTrendingLoading] = useState(true);
  const [recommendedLoading, setRecommendedLoading] = useState(false);
  const [trendingError, setTrendingError] = useState("");
  const [recommendedError, setRecommendedError] = useState("");
  const [noSkills, setNoSkills] = useState(false);

  const isJobSeeker =
    isAuthenticated && user?.role === "jobSeeker";

  const loadSavedIds = useCallback(async () => {
    if (!isJobSeeker) {
      setSavedIds(new Set());
      return;
    }

    try {
      const data = await getSavedJobs();
      setSavedIds(new Set((data.jobs || []).map((job) => job._id)));
    } catch {
      setSavedIds(new Set());
    }
  }, [isJobSeeker]);

  useEffect(() => {
    let cancelled = false;

    async function loadTrending() {
      setTrendingLoading(true);
      setTrendingError("");

      try {
        const data = await getJobs({
          status: "open",
          page: 1,
          limit: TRENDING_LIMIT,
        });
        if (!cancelled) {
          setTrendingJobs(data.jobs || []);
        }
      } catch (err) {
        if (!cancelled) {
          setTrendingJobs([]);
          setTrendingError(
            err.response?.data?.message || "Failed to load trending jobs."
          );
        }
      } finally {
        if (!cancelled) {
          setTrendingLoading(false);
        }
      }
    }

    loadTrending();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    loadSavedIds();
  }, [loadSavedIds]);

  useEffect(() => {
    if (!isJobSeeker) {
      setRecommendedJobs([]);
      setRecommendedError("");
      setNoSkills(false);
      return;
    }

    let cancelled = false;

    async function loadRecommended() {
      setRecommendedLoading(true);
      setRecommendedError("");
      setNoSkills(false);

      try {
        const data = await getRecommendedJobs();
        if (!cancelled) {
          const jobs = (data.jobs || []).slice(0, RECOMMENDED_LIMIT);
          setRecommendedJobs(jobs);
        }
      } catch (err) {
        if (cancelled) return;

        const message =
          err.response?.data?.message || "Failed to load recommendations.";

        if (
          err.response?.status === 400 &&
          message.toLowerCase().includes("skills")
        ) {
          setNoSkills(true);
          setRecommendedJobs([]);
        } else {
          setRecommendedError(message);
          setRecommendedJobs([]);
        }
      } finally {
        if (!cancelled) {
          setRecommendedLoading(false);
        }
      }
    }

    loadRecommended();
    return () => {
      cancelled = true;
    };
  }, [isJobSeeker]);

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
    <div className="page home-page">
      <header className="hero">
        <h1>GIU Nexus</h1>
        <p>AI-powered career and talent platform for students and recruiters.</p>
        <div className="hero-actions">
          <Link to="/jobs" className="btn-primary">
            Browse all jobs
          </Link>
          {isJobSeeker && (
            <Link to="/jobs/saved" className="btn-secondary">
              Saved jobs
            </Link>
          )}
        </div>
      </header>

      <section className="home-section">
        <h2>Trending jobs</h2>
        {trendingLoading && (
          <p className="status-message">Loading trending jobs…</p>
        )}
        {trendingError && (
          <p className="status-message error">{trendingError}</p>
        )}
        {!trendingLoading && !trendingError && trendingJobs.length === 0 && (
          <p className="status-message">No open jobs available right now.</p>
        )}
        {!trendingLoading && !trendingError && trendingJobs.length > 0 && (
          <div className="job-grid">
            {trendingJobs.map((job) => (
              <JobCard
                key={job._id}
                job={job}
                isSaved={savedIds.has(job._id)}
                onSaveToggle={handleSaveToggle}
              />
            ))}
          </div>
        )}
      </section>

      {isJobSeeker && (
        <section className="home-section">
          <h2>Recommended for you</h2>
          {recommendedLoading && (
            <p className="status-message">Loading recommendations…</p>
          )}
          {noSkills && (
            <p className="status-message">
              Add skills to your profile to get personalized recommendations.{" "}
              <Link to="/profile" className="text-link">
                Go to profile
              </Link>
            </p>
          )}
          {recommendedError && (
            <p className="status-message error">{recommendedError}</p>
          )}
          {!recommendedLoading &&
            !noSkills &&
            !recommendedError &&
            recommendedJobs.length === 0 && (
              <p className="status-message">
                No recommendations yet. Try updating your skills on your profile.
              </p>
            )}
          {!recommendedLoading &&
            !noSkills &&
            !recommendedError &&
            recommendedJobs.length > 0 && (
              <div className="job-grid">
                {recommendedJobs.map((job) => (
                  <JobCard
                    key={job._id}
                    job={job}
                    isSaved={savedIds.has(job._id)}
                    matchScore={job.score}
                    onSaveToggle={handleSaveToggle}
                  />
                ))}
              </div>
            )}
        </section>
      )}
    </div>
  );
}
