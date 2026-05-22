import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import CategoryBadge from '../../components/CategoryBadge'
import { getJobById, updateJob } from '../../services/jobServices'

function Field({ label, children }) {
  return (
    <div className="recruiter-job-field">
      <label>{label}</label>
      {children}
    </div>
  )
}

export default function EditJobPage() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [form, setForm] = useState({
    title: '',
    company: '',
    description: '',
    requirements: [''],
    location: '',
    type: '',
    salary: '',
    totalSlots: '',
  })

  const [loadingJob, setLoadingJob] = useState(true)
  const [saving, setSaving] = useState(false)
  const [fetchError, setFetchError] = useState('')
  const [saveError, setSaveError] = useState('')
  const [updatedJob, setUpdatedJob] = useState(null)

  useEffect(() => {
    let cancelled = false

    async function fetchJob() {
      try {
        const data = await getJobById(id)
        const job = data.job
        if (!cancelled) {
          setForm({
            title: job.title ?? '',
            company: job.company ?? '',
            description: job.description ?? '',
            requirements: job.requirements?.length ? job.requirements : [''],
            location: job.location ?? '',
            type: job.type ?? '',
            salary: job.salary != null ? String(job.salary) : '',
            totalSlots: job.totalSlots != null ? String(job.totalSlots) : '',
          })
        }
      } catch (err) {
        if (!cancelled) {
          setFetchError(err.message || 'Failed to load job details.')
        }
      } finally {
        if (!cancelled) setLoadingJob(false)
      }
    }

    fetchJob()
    return () => {
      cancelled = true
    }
  }, [id])

  function handleChange(e) {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  function handleReqChange(index, value) {
    setForm((prev) => {
      const requirements = [...prev.requirements]
      requirements[index] = value
      return { ...prev, requirements }
    })
  }

  function addReq() {
    setForm((prev) => ({ ...prev, requirements: [...prev.requirements, ''] }))
  }

  function removeReq(index) {
    setForm((prev) => {
      const requirements = prev.requirements.filter((_, i) => i !== index)
      return { ...prev, requirements: requirements.length ? requirements : [''] }
    })
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setSaving(true)
    setSaveError('')

    try {
      const payload = {
        title: form.title,
        company: form.company,
        description: form.description,
        requirements: form.requirements.filter((r) => r.trim() !== ''),
        location: form.location,
        type: form.type,
        totalSlots: Number(form.totalSlots),
      }
      if (form.salary !== '') payload.salary = Number(form.salary)

      const job = await updateJob(id, payload)
      setUpdatedJob(job)
    } catch (err) {
      setSaveError(err.message || 'Failed to save changes.')
    } finally {
      setSaving(false)
    }
  }

  if (loadingJob) {
    return (
      <div className="page recruiter-job-page recruiter-job-center">
        <p className="status-message">Loading job details…</p>
      </div>
    )
  }

  if (fetchError) {
    return (
      <div className="page recruiter-job-page recruiter-job-center">
        <p className="form-error">{fetchError}</p>
        <button
          type="button"
          className="btn-secondary"
          onClick={() => navigate('/recruiter/dashboard')}
        >
          Back to dashboard
        </button>
      </div>
    )
  }

  if (updatedJob) {
    return (
      <div className="page recruiter-job-page recruiter-job-success">
        <h2>Job updated successfully</h2>
        <p className="recruiter-job-meta">
          <strong>Title:</strong> {updatedJob.title}
        </p>
        <p className="recruiter-job-meta">
          <strong>Company:</strong> {updatedJob.company}
        </p>
        <p className="recruiter-job-meta">
          <strong>Location:</strong> {updatedJob.location}
        </p>
        <div className="recruiter-category-row">
          <span>AI-assigned category:</span>
          <CategoryBadge category={updatedJob.category} />
        </div>
        <p className="recruiter-job-note">
          Editing the description re-triggered AI category classification on the
          backend.
        </p>
        <div className="recruiter-job-actions">
          <button
            type="button"
            className="btn-secondary"
            onClick={() => setUpdatedJob(null)}
          >
            Continue editing
          </button>
          <button
            type="button"
            className="btn-primary"
            onClick={() => navigate('/recruiter/dashboard')}
          >
            Go to dashboard
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="page recruiter-job-page">
      <h2>Edit job</h2>

      {saveError && <p className="form-error">{saveError}</p>}

      <form onSubmit={handleSubmit} noValidate>
        <Field label="Job title *">
          <input
            name="title"
            value={form.title}
            onChange={handleChange}
            required
          />
        </Field>

        <Field label="Company *">
          <input
            name="company"
            value={form.company}
            onChange={handleChange}
            required
          />
        </Field>

        <Field label="Description *">
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            required
          />
        </Field>

        <Field label="Requirements">
          {form.requirements.map((req, i) => (
            <div key={i} className="recruiter-req-row">
              <input
                value={req}
                onChange={(e) => handleReqChange(i, e.target.value)}
                placeholder={`Requirement ${i + 1}`}
              />
              {form.requirements.length > 1 && (
                <button
                  type="button"
                  className="recruiter-remove-req"
                  onClick={() => removeReq(i)}
                >
                  ×
                </button>
              )}
            </div>
          ))}
          <button type="button" className="recruiter-add-req" onClick={addReq}>
            + Add requirement
          </button>
        </Field>

        <Field label="Location *">
          <input
            name="location"
            value={form.location}
            onChange={handleChange}
            required
          />
        </Field>

        <Field label="Job type *">
          <select name="type" value={form.type} onChange={handleChange} required>
            <option value="">Select type...</option>
            <option value="full-time">Full-time</option>
            <option value="part-time">Part-time</option>
            <option value="internship">Internship</option>
          </select>
        </Field>

        <Field label="Salary (optional)">
          <input
            name="salary"
            type="number"
            value={form.salary}
            onChange={handleChange}
            min="0"
          />
        </Field>

        <Field label="Total slots *">
          <input
            name="totalSlots"
            type="number"
            value={form.totalSlots}
            onChange={handleChange}
            min="1"
            required
          />
        </Field>

        <p className="recruiter-job-note">
          Saving changes to the description will re-run AI category classification.
        </p>

        <button type="submit" className="btn-primary" disabled={saving}>
          {saving ? 'Saving...' : 'Save changes'}
        </button>
      </form>
    </div>
  )
}
