import { Link } from "react-router-dom";
import CategoryBadge from "./CategoryBadge";
import SaveJobButton from "./SaveJobButton";

function formatJobType(type) {
  if (!type) return "";
  return type
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("-");
}

/**
 * @param {object} props
 * @param {object} props.job
 * @param {boolean} [props.isSaved]
 * @param {number} [props.matchScore]
 * @param {(jobId: string, saved: boolean) => void} [props.onSaveToggle]
 */
export default function JobCard({
  job,
  isSaved = false,
  matchScore = undefined,
  onSaveToggle,
}) {
  const jobId = job._id;

  return (
    <article className="job-card">
      <div className="job-card-header">
        <div>
          <CategoryBadge category={job.category} />
          {typeof matchScore === "number" && (
            <span className="match-score">Match: {matchScore}</span>
          )}
        </div>
        <SaveJobButton
          key={`${jobId}-${isSaved}`}
          jobId={jobId}
          status={job.status}
          initialSaved={isSaved}
          onToggle={(saved) => onSaveToggle?.(jobId, saved)}
        />
      </div>

      <Link to={`/jobs/${jobId}`} className="job-card-link">
        <h3>{job.title}</h3>
        <p className="job-company">{job.company}</p>
        <p className="job-meta">
          <span>{formatJobType(job.type)}</span>
          {job.location && <span> · {job.location}</span>}
        </p>
        {job.salary != null && (
          <p className="job-salary">${job.salary.toLocaleString()}</p>
        )}
      </Link>
    </article>
  );
}
