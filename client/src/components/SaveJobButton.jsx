import { useState } from "react";
import { useAuth } from "../context/useAuth";
import { toggleSaveJob } from "../services/jobsService";

/**
 * @param {object} props
 * @param {string} props.jobId
 * @param {string} [props.status]
 * @param {boolean} [props.initialSaved]
 * @param {(saved: boolean) => void} [props.onToggle]
 */
export default function SaveJobButton({
  jobId,
  status = "open",
  initialSaved = false,
  onToggle,
}) {
  const { user, isAuthenticated } = useAuth();
  const [saved, setSaved] = useState(initialSaved);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  if (!isAuthenticated || user?.role !== "jobSeeker") {
    return null;
  }

  const isDisabled = status !== "open" || loading;

  const handleClick = async (event) => {
    event.preventDefault();
    event.stopPropagation();

    if (isDisabled) return;

    const previous = saved;
    setError("");
    setSaved(!previous);
    setLoading(true);

    try {
      const data = await toggleSaveJob(jobId);
      setSaved(Boolean(data.saved));
      onToggle?.(Boolean(data.saved));
    } catch (err) {
      setSaved(previous);
      setError(err.message || "Could not update saved status.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="save-job-wrap">
      <button
        type="button"
        className={`save-job-btn ${saved ? "is-saved" : ""}`}
        onClick={handleClick}
        disabled={isDisabled}
        aria-label={saved ? "Unsave job" : "Save job"}
        title={
          status !== "open"
            ? "Only open jobs can be saved"
            : saved
              ? "Remove bookmark"
              : "Save job"
        }
      >
        {loading ? "…" : saved ? "★" : "☆"}
      </button>
      {error && <span className="inline-error">{error}</span>}
    </div>
  );
}
