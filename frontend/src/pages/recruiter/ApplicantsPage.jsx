import { useCallback, useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import AdminTable from '../../components/AdminTable'
import ApplicationStatusBadge from '../../components/ApplicationStatusBadge'
import SkillChip from '../../components/SkillChip'
import {
  getJobApplicants,
  updateApplicationStatus,
} from '../../services/applicationServices'
import { getJobById } from '../../services/jobServices'

function truncate(text, max = 50) {
  if (!text) return ''
  return text.length > max ? `${text.slice(0, max)}…` : text
}

export default function ApplicantsPage() {
  const { jobId } = useParams()
  const [applications, setApplications] = useState([])
  const [jobTitle, setJobTitle] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [statusError, setStatusError] = useState('')

  const loadApplicants = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const [apps, jobData] = await Promise.all([
        getJobApplicants(jobId),
        getJobById(jobId).catch(() => null),
      ])
      setApplications(apps)
      if (jobData?.job?.title) setJobTitle(jobData.job.title)
    } catch (err) {
      setError(err.message || 'Failed to load applicants.')
    } finally {
      setLoading(false)
    }
  }, [jobId])

  useEffect(() => {
    loadApplicants()
  }, [loadApplicants])

  async function handleStatusChange(applicationId, newStatus) {
    setStatusError('')
    try {
      const updated = await updateApplicationStatus(applicationId, newStatus)
      setApplications((prev) =>
        prev.map((app) =>
          app._id === applicationId
            ? { ...app, status: updated.status }
            : app,
        ),
      )
    } catch (err) {
      setStatusError(err.message || 'Failed to update status.')
    }
  }

  const columns = [
    {
      key: 'name',
      label: 'Name',
      render: (row) => row.user?.name || '—',
    },
    {
      key: 'email',
      label: 'Email',
      render: (row) => row.user?.email || '—',
    },
    {
      key: 'skills',
      label: 'Skills',
      render: (row) =>
        row.user?.skills?.length > 0 ? (
          <div className="applicant-skills">
            {row.user.skills.map((skill) => (
              <SkillChip key={skill} skill={skill} />
            ))}
          </div>
        ) : (
          <span className="applicant-cover-muted">No skills</span>
        ),
    },
    {
      key: 'coverLetter',
      label: 'Cover letter',
      render: (row) =>
        row.coverLetter ? (
          <span className="applicant-cover" title={row.coverLetter}>
            {truncate(row.coverLetter)}
          </span>
        ) : (
          <span className="applicant-cover-muted">None</span>
        ),
    },
    {
      key: 'appliedAt',
      label: 'Applied on',
      render: (row) =>
        row.appliedAt
          ? new Date(row.appliedAt).toLocaleDateString()
          : '—',
    },
    {
      key: 'status',
      label: 'Status',
      render: (row) => <ApplicationStatusBadge status={row.status} />,
    },
    {
      key: 'action',
      label: 'Update',
      render: (row) => (
        <select
          className="applicant-status-select"
          value={row.status}
          onChange={(e) => handleStatusChange(row._id, e.target.value)}
          aria-label={`Update status for ${row.user?.name || 'applicant'}`}
        >
          <option value="pending">Pending</option>
          <option value="shortlisted">Shortlisted</option>
          <option value="rejected">Rejected</option>
        </select>
      ),
    },
  ]

  return (
    <div className="page applicants-page">
      <div className="applicants-page-header">
        <h1>Applicants</h1>
        {jobTitle && (
          <p className="applicants-page-lead">
            Job: <strong>{jobTitle}</strong>
          </p>
        )}
        <p className="applicants-page-lead">
          <Link to="/recruiter/dashboard" className="table-link">
            ← Back to dashboard
          </Link>
        </p>
      </div>

      {statusError && <p className="form-error">{statusError}</p>}
      {error && <p className="form-error">{error}</p>}

      {!error && (
        <AdminTable
          columns={columns}
          rows={applications}
          loading={loading}
          emptyMessage="No applicants yet for this job."
        />
      )}
    </div>
  )
}
