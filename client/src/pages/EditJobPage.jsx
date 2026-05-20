import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import api from '../services/api.js'
import CategoryBadge from '../components/CategoryBadge.jsx'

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
  const [fetchError, setFetchError] = useState(null)
  const [saveError, setSaveError] = useState(null)
  const [updatedJob, setUpdatedJob] = useState(null)

  useEffect(() => {
    const fetchJob = async () => {
      try {
        const res = await api.get(`/jobs/${id}`)
        const job = res.data?.data ?? res.data?.job ?? res.data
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
      } catch (err) {
        setFetchError(err.response?.data?.message || 'Failed to load job details.')
      } finally {
        setLoadingJob(false)
      }
    }
    fetchJob()
  }, [id])

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleReqChange = (index, value) => {
    setForm((prev) => {
      const requirements = [...prev.requirements]
      requirements[index] = value
      return { ...prev, requirements }
    })
  }

  const addReq = () =>
    setForm((prev) => ({ ...prev, requirements: [...prev.requirements, ''] }))

  const removeReq = (index) =>
    setForm((prev) => {
      const requirements = prev.requirements.filter((_, i) => i !== index)
      return { ...prev, requirements: requirements.length ? requirements : [''] }
    })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    setSaveError(null)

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

      const res = await api.patch(`/jobs/${id}`, payload)
      const job = res.data?.data ?? res.data?.job ?? res.data
      setUpdatedJob(job)
    } catch (err) {
      setSaveError(err.response?.data?.message || 'Failed to save changes. Please try again.')
    } finally {
      setSaving(false)
    }
  }

  if (loadingJob) {
    return (
      <div style={s.center}>
        <p style={s.loadingText}>Loading job details...</p>
      </div>
    )
  }

  if (fetchError) {
    return (
      <div style={s.center}>
        <div style={s.errorBox}>{fetchError}</div>
        <button style={s.btnSecondary} onClick={() => navigate('/recruiter/dashboard')}>
          Back to Dashboard
        </button>
      </div>
    )
  }

  if (updatedJob) {
    return (
      <div style={s.container}>
        <div style={s.card}>
          <h2 style={{ ...s.heading, color: '#166534' }}>Job Updated Successfully!</h2>
          <p style={s.meta}><strong>Title:</strong> {updatedJob.title}</p>
          <p style={s.meta}><strong>Company:</strong> {updatedJob.company}</p>
          <p style={s.meta}><strong>Location:</strong> {updatedJob.location}</p>
          <div style={{ marginTop: 16 }}>
            <span style={s.label}>AI-Assigned Category: </span>
            <CategoryBadge category={updatedJob.category} />
          </div>
          <p style={s.note}>
            Editing the description re-triggered AI category classification on the backend.
          </p>
          <div style={s.row}>
            <button style={s.btnSecondary} onClick={() => setUpdatedJob(null)}>
              Continue Editing
            </button>
            <button style={s.btnPrimary} onClick={() => navigate('/recruiter/dashboard')}>
              Go to Dashboard
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div style={s.container}>
      <div style={s.card}>
        <h2 style={s.heading}>Edit Job</h2>

        {saveError && <div style={s.errorBox}>{saveError}</div>}

        <form onSubmit={handleSubmit} noValidate>
          <Field label="Job Title *">
            <input
              style={s.input}
              name="title"
              value={form.title}
              onChange={handleChange}
              required
            />
          </Field>

          <Field label="Company *">
            <input
              style={s.input}
              name="company"
              value={form.company}
              onChange={handleChange}
              required
            />
          </Field>

          <Field label="Description *">
            <textarea
              style={{ ...s.input, minHeight: 120, resize: 'vertical' }}
              name="description"
              value={form.description}
              onChange={handleChange}
              required
            />
          </Field>

          <Field label="Requirements">
            {form.requirements.map((req, i) => (
              <div key={i} style={s.reqRow}>
                <input
                  style={{ ...s.input, flex: 1, marginBottom: 0 }}
                  value={req}
                  onChange={(e) => handleReqChange(i, e.target.value)}
                  placeholder={`Requirement ${i + 1}`}
                />
                {form.requirements.length > 1 && (
                  <button type="button" style={s.removeBtn} onClick={() => removeReq(i)}>
                    ✕
                  </button>
                )}
              </div>
            ))}
            <button type="button" style={s.addBtn} onClick={addReq}>
              + Add Requirement
            </button>
          </Field>

          <Field label="Location *">
            <input
              style={s.input}
              name="location"
              value={form.location}
              onChange={handleChange}
              required
            />
          </Field>

          <Field label="Job Type *">
            <select
              style={s.input}
              name="type"
              value={form.type}
              onChange={handleChange}
              required
            >
              <option value="">Select type...</option>
              <option value="full-time">Full-time</option>
              <option value="part-time">Part-time</option>
              <option value="internship">Internship</option>
            </select>
          </Field>

          <Field label="Salary (optional)">
            <input
              style={s.input}
              name="salary"
              type="number"
              value={form.salary}
              onChange={handleChange}
              min="0"
            />
          </Field>

          <Field label="Total Slots *">
            <input
              style={s.input}
              name="totalSlots"
              type="number"
              value={form.totalSlots}
              onChange={handleChange}
              min="1"
              required
            />
          </Field>

          <p style={s.note}>
            Editing the description will re-trigger AI category classification on save.
          </p>

          <button type="submit" style={saving ? s.btnDisabled : s.btnPrimary} disabled={saving}>
            {saving ? 'Saving...' : 'Save Changes'}
          </button>
        </form>
      </div>
    </div>
  )
}

function Field({ label, children }) {
  return (
    <div style={{ marginBottom: 20 }}>
      <label style={s.label}>{label}</label>
      {children}
    </div>
  )
}

const s = {
  container: {
    minHeight: '100vh',
    backgroundColor: '#f9fafb',
    padding: '32px 16px',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  center: {
    minHeight: '100vh',
    backgroundColor: '#f9fafb',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
    gap: 16,
  },
  loadingText: {
    color: '#6b7280',
    fontSize: '0.95rem',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 8,
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
    padding: 32,
    width: '100%',
    maxWidth: 640,
  },
  heading: {
    fontSize: '1.5rem',
    fontWeight: 700,
    marginBottom: 24,
    color: '#111827',
  },
  label: {
    display: 'block',
    fontWeight: 600,
    fontSize: '0.875rem',
    marginBottom: 6,
    color: '#374151',
  },
  input: {
    width: '100%',
    padding: '8px 12px',
    borderRadius: 6,
    border: '1px solid #d1d5db',
    fontSize: '0.875rem',
    color: '#111827',
    boxSizing: 'border-box',
    outline: 'none',
    fontFamily: 'inherit',
  },
  reqRow: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  removeBtn: {
    background: '#fee2e2',
    color: '#dc2626',
    border: 'none',
    borderRadius: 4,
    padding: '6px 10px',
    cursor: 'pointer',
    fontWeight: 700,
    flexShrink: 0,
  },
  addBtn: {
    background: 'none',
    border: '1px dashed #9ca3af',
    color: '#6b7280',
    borderRadius: 6,
    padding: '6px 14px',
    cursor: 'pointer',
    fontSize: '0.875rem',
    marginTop: 4,
  },
  errorBox: {
    backgroundColor: '#fee2e2',
    color: '#dc2626',
    padding: '10px 14px',
    borderRadius: 6,
    marginBottom: 16,
    fontSize: '0.875rem',
  },
  note: {
    fontSize: '0.8rem',
    color: '#6b7280',
    fontStyle: 'italic',
    marginBottom: 20,
  },
  meta: {
    fontSize: '0.9rem',
    color: '#374151',
    marginBottom: 6,
  },
  btnPrimary: {
    backgroundColor: '#2563eb',
    color: '#fff',
    border: 'none',
    borderRadius: 6,
    padding: '10px 24px',
    fontSize: '0.875rem',
    fontWeight: 600,
    cursor: 'pointer',
  },
  btnSecondary: {
    backgroundColor: '#f3f4f6',
    color: '#374151',
    border: '1px solid #d1d5db',
    borderRadius: 6,
    padding: '10px 24px',
    fontSize: '0.875rem',
    fontWeight: 600,
    cursor: 'pointer',
  },
  btnDisabled: {
    backgroundColor: '#93c5fd',
    color: '#fff',
    border: 'none',
    borderRadius: 6,
    padding: '10px 24px',
    fontSize: '0.875rem',
    fontWeight: 600,
    cursor: 'not-allowed',
  },
  row: {
    display: 'flex',
    gap: 12,
    marginTop: 24,
    flexWrap: 'wrap',
  },
}
