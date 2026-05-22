import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../services/api.js'
import CategoryBadge from '../components/CategoryBadge.jsx'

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

export default function CreateJobPage() {
  const navigate = useNavigate()
  const [form, setForm] = useState(initialForm)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [createdJob, setCreatedJob] = useState(null)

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
    setLoading(true)
    setError(null)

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

      const res = await api.post('/jobs', payload)
      const job = res.data?.data ?? res.data?.job ?? res.data
      setCreatedJob(job)
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create job. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  if (createdJob) {
    return (
      <div style={s.container}>
        <div style={s.card}>
          <h2 style={{ ...s.heading, color: '#166534' }}>Job Posted Successfully!</h2>
          <p style={s.meta}><strong>Title:</strong> {createdJob.title}</p>
          <p style={s.meta}><strong>Company:</strong> {createdJob.company}</p>
          <p style={s.meta}><strong>Location:</strong> {createdJob.location}</p>
          <div style={{ marginTop: 16 }}>
            <span style={s.label}>AI-Assigned Category: </span>
            <CategoryBadge category={createdJob.category} />
          </div>
          <p style={s.note}>
            The category above was automatically classified by AI based on the job description.
          </p>
          <div style={s.row}>
            <button style={s.btnSecondary} onClick={() => { setCreatedJob(null); setForm(initialForm) }}>
              Post Another Job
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
        <h2 style={s.heading}>Post a New Job</h2>

        {error && <div style={s.errorBox}>{error}</div>}

        <form onSubmit={handleSubmit} noValidate>
          <Field label="Job Title *">
            <input
              style={s.input}
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="e.g. Senior React Developer"
              required
            />
          </Field>

          <Field label="Company *">
            <input
              style={s.input}
              name="company"
              value={form.company}
              onChange={handleChange}
              placeholder="e.g. Acme Corp"
              required
            />
          </Field>

          <Field label="Description *">
            <textarea
              style={{ ...s.input, minHeight: 120, resize: 'vertical' }}
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Describe the role and responsibilities..."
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
              placeholder="e.g. Cairo, Egypt"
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
              placeholder="e.g. 50000"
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
              placeholder="e.g. 3"
              min="1"
              required
            />
          </Field>

          <p style={s.note}>
            Category is not in this form — it will be automatically assigned by AI after submission.
          </p>

          <button type="submit" style={loading ? s.btnDisabled : s.btnPrimary} disabled={loading}>
            {loading ? 'Posting...' : 'Post Job'}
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
