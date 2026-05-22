import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../services/api'
import JobCard from '../components/JobCard'
import Spinner from '../components/Spinner'

export default function RecommendedJobsPage() {
  const [jobs, setJobs] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let cancelled = false

    async function loadRecommended() {
      setLoading(true)
      setError('')

      try {
        const { data } = await api.get('/jobs/recommended')
        if (!cancelled) {
          setJobs(data.jobs || [])
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message)
        }
      } finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    }

    loadRecommended()

    return () => {
      cancelled = true
    }
  }, [])

  if (loading) {
    return (
      <div className="page">
        <h1>Recommended for you</h1>
        <Spinner />
      </div>
    )
  }

  const noSkills =
    error.toLowerCase().includes('skills') ||
    error.toLowerCase().includes('extract')

  return (
    <div className="page">
      <h1>Recommended for you</h1>

      {noSkills && (
        <div className="empty-state">
          <p>Add skills to your profile to get personalized job recommendations.</p>
          <Link to="/profile">Go to profile</Link>
        </div>
      )}

      {error && !noSkills && <p className="form-error">{error}</p>}

      {!error && jobs.length === 0 && (
        <p className="empty-state">No open jobs to recommend right now.</p>
      )}

      {!error && jobs.length > 0 && (
        <div className="job-grid">
          {jobs.map((job) => (
            <JobCard key={job._id} job={job} matchScore={job.score} />
          ))}
        </div>
      )}
    </div>
  )
}
