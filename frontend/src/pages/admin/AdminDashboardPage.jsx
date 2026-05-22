import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import StatsCard from '../../components/StatsCard'
import Spinner from '../../components/Spinner'
import { fetchAdminStats } from '../../services/adminService'
import { formatRole } from '../../utils/theme'

export default function AdminDashboardPage() {
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let cancelled = false

    async function load() {
      setLoading(true)
      setError('')
      try {
        const data = await fetchAdminStats()
        if (!cancelled) setStats(data)
      } catch (err) {
        if (!cancelled) setError(err.message)
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    load()
    return () => {
      cancelled = true
    }
  }, [])

  if (loading) return <Spinner />
  if (error) {
    return (
      <div className="page">
        <p className="form-error">{error}</p>
      </div>
    )
  }

  const userTotal = Object.values(stats.usersByRole || {}).reduce(
    (a, b) => a + b,
    0,
  )
  const jobTotal = Object.values(stats.jobsByStatus || {}).reduce(
    (a, b) => a + b,
    0,
  )
  const appTotal = Object.values(stats.appsByStatus || {}).reduce(
    (a, b) => a + b,
    0,
  )

  return (
    <div className="page dashboard-page">
      <header className="page-header">
        <h1>Admin dashboard</h1>
        <p className="page-lead">Platform overview and quick actions.</p>
      </header>

      <section className="stats-section">
        <StatsCard title="Total users" value={userTotal} subtitle="All roles" />
        <StatsCard title="Job posts" value={jobTotal} subtitle="Open + closed" />
        <StatsCard
          title="Applications"
          value={appTotal}
          subtitle="All statuses"
        />
        <StatsCard
          title="Top job posts"
          value={stats.topJobs?.length ?? 0}
          subtitle="By applicant count"
        />
      </section>

      <div className="dashboard-grid">
        <section className="dashboard-panel">
          <h2>Users by role</h2>
          <ul className="stat-list">
            {Object.entries(stats.usersByRole || {}).map(([role, count]) => (
              <li key={role}>
                <span>{formatRole(role)}</span>
                <strong>{count}</strong>
              </li>
            ))}
          </ul>
        </section>

        <section className="dashboard-panel">
          <h2>Jobs by status</h2>
          <ul className="stat-list">
            {Object.entries(stats.jobsByStatus || {}).map(([status, count]) => (
              <li key={status}>
                <span>{status}</span>
                <strong>{count}</strong>
              </li>
            ))}
          </ul>
        </section>

        <section className="dashboard-panel">
          <h2>Applications by status</h2>
          <ul className="stat-list">
            {Object.entries(stats.appsByStatus || {}).map(([status, count]) => (
              <li key={status}>
                <span>{status}</span>
                <strong>{count}</strong>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section className="dashboard-panel">
        <h2>Top jobs (applicants)</h2>
        {stats.topJobs?.length ? (
          <ol className="leaderboard">
            {stats.topJobs.map((job, index) => (
              <li key={job._id}>
                <span className="leaderboard-rank">{index + 1}</span>
                <div>
                  <strong>{job.title}</strong>
                  <span className="leaderboard-meta">
                    {job.company} · {job.applicationCount} applicants
                  </span>
                </div>
              </li>
            ))}
          </ol>
        ) : (
          <p className="empty-table">No job posts yet.</p>
        )}
      </section>

      <nav className="admin-quick-links">
        <Link to="/admin/recruiters" className="btn-primary btn-inline">
          Pending recruiters
        </Link>
        <Link to="/admin/jobs" className="btn-secondary btn-inline">
          Manage jobs
        </Link>
        <Link to="/admin/users" className="btn-secondary btn-inline">
          Manage users
        </Link>
      </nav>
    </div>
  )
}
