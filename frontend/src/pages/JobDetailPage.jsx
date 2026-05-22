import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import CategoryBadge from '../components/CategoryBadge'
import Modal from '../components/Modal'
import SaveJobButton from '../components/SaveJobButton'
import StatusBadge from '../components/StatusBadge'
import { useAuth } from '../context/AuthContext'
import { applyToJob, getMyApplications } from '../services/applicationServices'
import { getJobById, getSavedJobs } from '../services/jobServices'

function formatJobType(type) {
  if (!type) return ''
  return type
    .split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join('-')
}

export default function JobDetailPage() {
  const { id } = useParams()
  const { user, isAuthenticated } = useAuth()
  const [job, setJob] = useState(null)
  const [isSaved, setIsSaved] = useState(false)
  const [application, setApplication] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [applyOpen, setApplyOpen] = useState(false)
  const [coverLetter, setCoverLetter] = useState('')
  const [applyLoading, setApplyLoading] = useState(false)
  const [applyError, setApplyError] = useState('')

  const isJobSeeker =
    isAuthenticated && user?.role === 'jobSeeker'

  useEffect(() => {
    let cancelled = false

    async function loadJob() {
      setLoading(true)
      setError('')

      try {
        const data = await getJobById(id)
        if (!cancelled) setJob(data.job)
      } catch (err) {
        if (!cancelled) {
          setJob(null)
          setError(err.message || 'Failed to load job.')
        }
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    loadJob()
    return () => {
      cancelled = true
    }
  }, [id])

  useEffect(() => {
    let cancelled = false

    async function loadSavedState() {
      if (!isJobSeeker || !id) {
        setIsSaved(false)
        return
      }

      try {
        const data = await getSavedJobs()
        if (!cancelled) {
          const saved = (data.jobs || []).some(
            (item) => String(item._id) === String(id),
          )
          setIsSaved(saved)
        }
      } catch {
        if (!cancelled) setIsSaved(false)
      }
    }

    loadSavedState()
    return () => {
      cancelled = true
    }
  }, [id, isJobSeeker])

  useEffect(() => {
    let cancelled = false

    async function loadApplication() {
      if (!isJobSeeker || !id) {
        setApplication(null)
        return
      }

      try {
        const applications = await getMyApplications()
        if (!cancelled) {
          const match = applications.find(
            (app) => String(app.job?._id || app.job) === String(id),
          )
          setApplication(match || null)
        }
      } catch {
        if (!cancelled) setApplication(null)
      }
    }

    loadApplication()
    return () => {
      cancelled = true
    }
  }, [id, isJobSeeker])

  async function handleApply() {
    setApplyError('')
    setApplyLoading(true)

    try {
      const created = await applyToJob(id, coverLetter)
      setApplication(created)
      setApplyOpen(false)
      setCoverLetter('')
    } catch (err) {
      setApplyError(err.message)
    } finally {
      setApplyLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="page job-detail-page">
        <p className="status-message">Loading job details…</p>
      </div>
    )
  }

  if (error || !job) {
    return (
      <div className="page job-detail-page">
        <p className="status-message error">{error || 'Job not found.'}</p>
        <Link to="/jobs" className="text-link">
          Back to jobs
        </Link>
      </div>
    )
  }

  const canApply =
    isJobSeeker && !application && job.status === 'open'

  return (
    <div className="page job-detail-page">
      <Link to="/jobs" className="text-link">
        ← Back to jobs
      </Link>

      <header className="job-detail-header">
        <div>
          <CategoryBadge category={job.category} />
          <h1>{job.title}</h1>
          <p className="job-company">{job.company}</p>
          <p className="job-meta">
            {formatJobType(job.type)}
            {job.location && ` · ${job.location}`}
            {job.status && ` · ${job.status}`}
          </p>
        </div>
        <div className="job-detail-actions">
          <SaveJobButton
            jobId={job._id}
            status={job.status}
            initialSaved={isSaved}
            onToggle={setIsSaved}
          />
          {application && (
            <div className="application-status-wrap">
              <span className="application-status-label">Application:</span>
              <StatusBadge status={application.status} />
            </div>
          )}
          {canApply && (
            <button
              type="button"
              className="btn-primary"
              onClick={() => setApplyOpen(true)}
            >
              Apply
            </button>
          )}
        </div>
      </header>

      {job.salary != null && (
        <p className="job-salary">Salary: ${job.salary.toLocaleString()}</p>
      )}

      <section className="job-section">
        <h2>Description</h2>
        <p className="job-description">{job.description}</p>
      </section>

      {job.requirements?.length > 0 && (
        <section className="job-section">
          <h2>Requirements</h2>
          <ul className="requirements-list">
            {job.requirements.map((item, index) => (
              <li key={`${item}-${index}`}>{item}</li>
            ))}
          </ul>
        </section>
      )}

      {job.totalSlots != null && (
        <p className="job-meta">Open slots: {job.totalSlots}</p>
      )}

      <Modal
        open={applyOpen}
        title={`Apply to ${job.title}`}
        confirmLabel="Submit application"
        loading={applyLoading}
        onCancel={() => {
          setApplyOpen(false)
          setApplyError('')
        }}
        onConfirm={handleApply}
      >
        <label className="apply-modal-label">
          Cover letter (optional)
          <textarea
            className="apply-modal-textarea"
            rows={5}
            value={coverLetter}
            onChange={(e) => setCoverLetter(e.target.value)}
            placeholder="Tell the recruiter why you are a good fit…"
          />
        </label>
        {applyError && <p className="form-error">{applyError}</p>}
      </Modal>
    </div>
  )
}
