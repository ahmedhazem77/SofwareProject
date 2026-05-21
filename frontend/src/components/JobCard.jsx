import { Link } from 'react-router-dom'
import { getCategoryColor } from '../utils/categoryColors'

export default function JobCard({ job, score }) {
  const categoryColor = getCategoryColor(job.category)

  return (
    <article className="job-card">
      <div className="job-card-header">
        <h3>{job.title}</h3>
        {job.category && (
          <span
            className="category-badge"
            style={{ backgroundColor: categoryColor }}
          >
            {job.category}
          </span>
        )}
      </div>
      <p className="job-company">{job.company}</p>
      <p className="job-meta">
        {job.type}
        {job.location ? ` · ${job.location}` : ''}
      </p>
      {score != null && (
        <p className="job-score">Match score: {score}</p>
      )}
      <Link to={`/jobs/${job._id}`} className="job-card-link">
        View details
      </Link>
    </article>
  )
}
