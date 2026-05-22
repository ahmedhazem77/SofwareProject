import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import ApplicationStatusBadge from '../components/ApplicationStatusBadge'
import { getMyApplications } from '../services/applicationServices'

export default function MyApplicationsPage() {
  const [applications, setApplications] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let cancelled = false

    async function load() {
      try {
        const list = await getMyApplications()
        if (!cancelled) setApplications(list)
      } catch (err) {
        if (!cancelled) {
          setError(err.message || 'Failed to load your applications.')
        }
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    load()
    return () => {
      cancelled = true
    }
  }, [])

  if (loading) {
    return (
      <div className="page my-applications-page">
        <p className="status-message">Loading your applications…</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="page my-applications-page">
        <p className="form-error">{error}</p>
      </div>
    )
  }

  return (
    <div className="page my-applications-page">
      <h1>My applications</h1>

      {applications.length === 0 ? (
        <p className="empty-state">
          You have not applied to any jobs yet.{' '}
          <Link to="/jobs">Browse jobs</Link>
        </p>
      ) : (
        applications.map((app) => (
          <article key={app._id} className="application-card">
            <div className="application-card-header">
              <div>
                <h2 className="application-card-title">
                  {app.job?._id ? (
                    <Link to={`/jobs/${app.job._id}`}>{app.job.title}</Link>
                  ) : (
                    app.job?.title || 'Job'
                  )}
                </h2>
                <p className="application-card-company">
                  {app.job?.company}
                </p>
                {(app.job?.type || app.job?.location) && (
                  <p className="application-card-meta">
                    {[app.job?.type, app.job?.location]
                      .filter(Boolean)
                      .join(' · ')}
                  </p>
                )}
                <p className="application-card-date">
                  Applied on{' '}
                  {app.appliedAt
                    ? new Date(app.appliedAt).toLocaleDateString()
                    : '—'}
                </p>
              </div>
              <ApplicationStatusBadge status={app.status} />
            </div>
          </article>
        ))
      )}
    </div>
  )
}
