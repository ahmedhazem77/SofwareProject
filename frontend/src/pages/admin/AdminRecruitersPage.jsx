import { useCallback, useEffect, useState } from 'react'
import AdminTable from '../../components/AdminTable'
import Modal from '../../components/Modal'
import StatusBadge from '../../components/StatusBadge'
import {
  fetchUsers,
  updateUserStatus,
} from '../../services/adminService'

export default function AdminRecruitersPage() {
  const [recruiters, setRecruiters] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [actionLoading, setActionLoading] = useState(false)
  const [modal, setModal] = useState({ open: false, user: null, nextStatus: null })

  const load = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const { users } = await fetchUsers({
        role: 'recruiter',
        status: 'pending',
        limit: 100,
      })
      setRecruiters(users)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    load()
  }, [load])

  function openAction(user, nextStatus) {
    setModal({ open: true, user, nextStatus })
  }

  async function confirmAction() {
    if (!modal.user) return
    setActionLoading(true)
    try {
      await updateUserStatus(modal.user._id, modal.nextStatus)
      setModal({ open: false, user: null, nextStatus: null })
      await load()
    } catch (err) {
      setError(err.message)
    } finally {
      setActionLoading(false)
    }
  }

  const columns = [
    { key: 'name', label: 'Name' },
    { key: 'email', label: 'Email' },
    {
      key: 'status',
      label: 'Status',
      render: (row) => <StatusBadge status={row.status} />,
    },
    {
      key: 'actions',
      label: 'Actions',
      render: (row) => (
        <div className="table-actions">
          <button
            type="button"
            className="btn-primary btn-sm"
            onClick={() => openAction(row, 'approved')}
          >
            Approve
          </button>
          <button
            type="button"
            className="btn-danger btn-sm"
            onClick={() => openAction(row, 'rejected')}
          >
            Reject
          </button>
        </div>
      ),
    },
  ]

  return (
    <div className="page">
      <h1>Pending recruiters</h1>
      <p className="page-lead">
        Review recruiter sign-ups awaiting approval before they can post jobs.
      </p>

      {error && <p className="form-error">{error}</p>}

      <AdminTable
        columns={columns}
        rows={recruiters}
        loading={loading}
        emptyMessage="No pending recruiters — you're all caught up."
      />

      <Modal
        open={modal.open}
        title={
          modal.nextStatus === 'approved'
            ? 'Approve recruiter'
            : 'Reject recruiter'
        }
        danger={modal.nextStatus === 'rejected'}
        loading={actionLoading}
        confirmLabel={modal.nextStatus === 'approved' ? 'Approve' : 'Reject'}
        onCancel={() =>
          setModal({ open: false, user: null, nextStatus: null })
        }
        onConfirm={confirmAction}
      >
        <p>
          {modal.nextStatus === 'approved' ? 'Approve' : 'Reject'}{' '}
          <strong>{modal.user?.name}</strong> ({modal.user?.email})?
        </p>
      </Modal>
    </div>
  )
}
