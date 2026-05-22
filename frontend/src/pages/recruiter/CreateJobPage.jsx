import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import CategoryBadge from '../../components/CategoryBadge'
import { createJob } from '../../services/jobServices'

const initialForm = {
  title: '',
  company: '',
  description: '',
  requirements: [''],
  location: '',
  type: '',
  salary: '',
  totalSlots: '',
}

function Field({ label, children }) {
  return (
    <div className="recruiter-job-field">
      <label>{label}</label>
      {children}
    </div>
  )
}

export default function CreateJobPage() {
  const navigate = useNavigate()
  const [form, setForm] = useState(initialForm)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [createdJob, setCreatedJob] = useState(null)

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
    setLoading(true)
    setError('')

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

      const job = await createJob(payload)
      setCreatedJob(job)
    } catch (err) {
      setError(err.message || 'Failed to create job. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  if (createdJob) {
    return (
      <div className="page recruiter-job-page recruiter-job-success">
        <h2>Job posted successfully</h2>
        <p className="recruiter-job-meta">
          <strong>Title:</strong> {createdJob.title}
        </p>
        <p className="recruiter-job-meta">
          <strong>Company:</strong> {createdJob.company}
        </p>
        <p className="recruiter-job-meta">
          <strong>Location:</strong> {createdJob.location}
        </p>
        <div className="recruiter-category-row">
          <span>AI-assigned category:</span>
          <CategoryBadge category={createdJob.category} />
        </div>
        <p className="recruiter-job-note">
          The category was automatically classified by AI from the job description.
        </p>
        <div className="recruiter-job-actions">
          <button
            type="button"
            className="btn-secondary"
            onClick={() => {
              setCreatedJob(null)
              setForm(initialForm)
            }}
          >
            Post another job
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
      <h2>Post a new job</h2>

      {error && <p className="form-error">{error}</p>}

      <form onSubmit={handleSubmit} noValidate>
        <Field label="Job title *">
          <input
            name="title"
            value={form.title}
            onChange={handleChange}
            placeholder="e.g. Senior React Developer"
            required
          />
        </Field>

        <Field label="Company *">
          <input
            name="company"
            value={form.company}
            onChange={handleChange}
            placeholder="e.g. Acme Corp"
            required
          />
        </Field>

        <Field label="Description *">
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            placeholder="Describe the role and responsibilities..."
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
            placeholder="e.g. Cairo, Egypt"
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
            placeholder="e.g. 50000"
            min="0"
          />
        </Field>

        <Field label="Total slots *">
          <input
            name="totalSlots"
            type="number"
            value={form.totalSlots}
            onChange={handleChange}
            placeholder="e.g. 3"
            min="1"
            required
          />
        </Field>

        <p className="recruiter-job-note">
          Category is not in this form — it is assigned automatically by AI after
          you submit.
        </p>

        <button type="submit" className="btn-primary" disabled={loading}>
          {loading ? 'Posting...' : 'Post job'}
        </button>
      </form>
    </div>
  )
}
