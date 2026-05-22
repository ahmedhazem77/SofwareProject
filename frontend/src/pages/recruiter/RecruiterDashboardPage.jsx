import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import AdminTable from '../../components/AdminTable'
import CategoryBadge from '../../components/CategoryBadge'
import Spinner from '../../components/Spinner'
import StatusBadge from '../../components/StatusBadge'
import { useAuth } from '../../context/AuthContext'
import {
  fetchApplicantCount,
  fetchMyJobs,
} from '../../services/adminService'

export default function RecruiterDashboardPage() {
  const { user } = useAuth()
  const [jobs, setJobs] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    if (user?.status === 'pending') {
      setLoading(false)
      return undefined
    }

    let cancelled = false

    async function load() {
      setLoading(true)
      setError('')
      try {
        const list = await fetchMyJobs()
        const withCounts = await Promise.all(
          list.map(async (job) => {
            try {
              const count = await fetchApplicantCount(job._id)
              return { ...job, applicantCount: count }
            } catch {
              return { ...job, applicantCount: 0 }
            }
          }),
        )
        if (!cancelled) setJobs(withCounts)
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
  }, [user?.status])

  if (user?.status === 'pending') {
    return (
      <div className="page">
        <h1>Recruiter dashboard</h1>
        <div className="banner banner-warning">
          Your recruiter account is pending admin approval. You cannot post or
          manage jobs until an administrator approves your account.
        </div>
      </div>
    )
  }

  const columns = [
    { key: 'title', label: 'Title' },
    { key: 'company', label: 'Company' },
    {
      key: 'category',
      label: 'Category',
      render: (row) =>
        row.category ? <CategoryBadge category={row.category} /> : '—',
    },
    {
      key: 'status',
      label: 'Status',
      render: (row) => <StatusBadge status={row.status} />,
    },
    {
      key: 'applicantCount',
      label: 'Applicants',
      render: (row) => row.applicantCount ?? 0,
    },
    {
      key: 'actions',
      label: 'Actions',
      render: (row) => (
        <div className="table-actions">
          <Link
            to={`/recruiter/jobs/${row._id}/edit`}
            className="table-link"
          >
            Edit
          </Link>
          <Link
            to={`/recruiter/applicants/${row._id}`}
            className="table-link"
          >
            Applicants
          </Link>
        </div>
      ),
    },
  ]

  return (
    <div className="page page-wide">
      <header className="page-header row-header">
        <div>
          <h1>Recruiter dashboard</h1>
          <p className="page-lead">Your job posts and applicant overview.</p>
        </div>
        <Link to="/recruiter/jobs/create" className="btn-primary btn-inline">
          Post a job
        </Link>
      </header>

      {error && <p className="form-error">{error}</p>}

      {loading ? (
        <Spinner />
      ) : (
        <AdminTable
          columns={columns}
          rows={jobs}
          loading={false}
          emptyMessage="You have not posted any jobs yet. Create your first listing."
        />
      )}
    </div>
  )
}
