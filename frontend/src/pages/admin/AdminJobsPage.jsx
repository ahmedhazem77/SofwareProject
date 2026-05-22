import { useCallback, useEffect, useState } from 'react'
import AdminTable from '../../components/AdminTable'
import Modal from '../../components/Modal'
import StatusBadge from '../../components/StatusBadge'
import CategoryBadge from '../../components/CategoryBadge'
import { deleteJob, fetchJobs } from '../../services/adminService'

export default function AdminJobsPage() {
  const [jobs, setJobs] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [actionLoading, setActionLoading] = useState(false)
  const [modal, setModal] = useState({ open: false, job: null })

  const load = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const { jobs: list } = await fetchJobs({ limit: 100 })
      setJobs(list)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    load()
  }, [load])

  async function confirmDelete() {
    if (!modal.job) return
    setActionLoading(true)
    try {
      await deleteJob(modal.job._id)
      setModal({ open: false, job: null })
      await load()
    } catch (err) {
      setError(err.message)
    } finally {
      setActionLoading(false)
    }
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
    { key: 'type', label: 'Type' },
    {
      key: 'status',
      label: 'Status',
      render: (row) => <StatusBadge status={row.status} />,
    },
    {
      key: 'actions',
      label: 'Actions',
      render: (row) => (
        <button
          type="button"
          className="btn-danger btn-sm"
          onClick={() => setModal({ open: true, job: row })}
        >
          Delete
        </button>
      ),
    },
  ]

  return (
    <div className="page">
      <h1>All job posts</h1>
      <p className="page-lead">
        View and remove any listing on the platform (open or closed).
      </p>

      {error && <p className="form-error">{error}</p>}

      <AdminTable
        columns={columns}
        rows={jobs}
        loading={loading}
        emptyMessage="No job posts found."
      />

      <Modal
        open={modal.open}
        title="Delete job post"
        danger
        loading={actionLoading}
        confirmLabel="Delete"
        onCancel={() => setModal({ open: false, job: null })}
        onConfirm={confirmDelete}
      >
        <p>
          Permanently delete <strong>{modal.job?.title}</strong> at{' '}
          {modal.job?.company}? This cannot be undone.
        </p>
      </Modal>
    </div>
  )
}
