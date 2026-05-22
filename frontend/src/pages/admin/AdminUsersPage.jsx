import { useCallback, useEffect, useState } from 'react'
import AdminTable from '../../components/AdminTable'
import Modal from '../../components/Modal'
import StatusBadge from '../../components/StatusBadge'
import {
  deleteUser,
  fetchUsers,
  updateUserStatus,
} from '../../services/adminService'
import { formatRole } from '../../utils/theme'

const ROLES = ['', 'jobSeeker', 'recruiter', 'admin']
const STATUSES = ['', 'pending', 'approved', 'rejected']

export default function AdminUsersPage() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [filters, setFilters] = useState({ role: '', status: '' })
  const [actionLoading, setActionLoading] = useState(false)
  const [modal, setModal] = useState({
    open: false,
    type: null,
    user: null,
    nextStatus: null,
  })

  const load = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const params = { limit: 100 }
      if (filters.role) params.role = filters.role
      if (filters.status) params.status = filters.status
      const { users: list } = await fetchUsers(params)
      setUsers(list)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [filters])

  useEffect(() => {
    load()
  }, [load])

  function openStatus(user, nextStatus) {
    setModal({ open: true, type: 'status', user, nextStatus })
  }

  function openDelete(user) {
    setModal({ open: true, type: 'delete', user, nextStatus: null })
  }

  async function confirmModal() {
    if (!modal.user) return
    setActionLoading(true)
    try {
      if (modal.type === 'delete') {
        await deleteUser(modal.user._id)
      } else {
        await updateUserStatus(modal.user._id, modal.nextStatus)
      }
      setModal({ open: false, type: null, user: null, nextStatus: null })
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
      key: 'role',
      label: 'Role',
      render: (row) => formatRole(row.role),
    },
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
          {row.status !== 'approved' && (
            <button
              type="button"
              className="btn-primary btn-sm"
              onClick={() => openStatus(row, 'approved')}
            >
              Approve
            </button>
          )}
          {row.status !== 'rejected' && (
            <button
              type="button"
              className="btn-secondary btn-sm"
              onClick={() => openStatus(row, 'rejected')}
            >
              Reject
            </button>
          )}
          <button
            type="button"
            className="btn-danger btn-sm"
            onClick={() => openDelete(row)}
          >
            Delete
          </button>
        </div>
      ),
    },
  ]

  return (
    <div className="page page-wide">
      <h1>Users</h1>
      <p className="page-lead">
        Manage accounts — filter by role or status, update approval, or remove
        users.
      </p>

      <div className="filter-bar">
        <label>
          Role
          <select
            value={filters.role}
            onChange={(e) =>
              setFilters((f) => ({ ...f, role: e.target.value }))
            }
          >
            <option value="">All roles</option>
            {ROLES.filter(Boolean).map((r) => (
              <option key={r} value={r}>
                {formatRole(r)}
              </option>
            ))}
          </select>
        </label>
        <label>
          Status
          <select
            value={filters.status}
            onChange={(e) =>
              setFilters((f) => ({ ...f, status: e.target.value }))
            }
          >
            <option value="">All statuses</option>
            {STATUSES.filter(Boolean).map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </label>
      </div>

      {error && <p className="form-error">{error}</p>}

      <AdminTable
        columns={columns}
        rows={users}
        loading={loading}
        emptyMessage="No users match these filters."
      />

      <Modal
        open={modal.open}
        title={
          modal.type === 'delete'
            ? 'Delete user'
            : `Set status to ${modal.nextStatus}`
        }
        danger={modal.type === 'delete' || modal.nextStatus === 'rejected'}
        loading={actionLoading}
        confirmLabel={modal.type === 'delete' ? 'Delete' : 'Update'}
        onCancel={() =>
          setModal({ open: false, type: null, user: null, nextStatus: null })
        }
        onConfirm={confirmModal}
      >
        {modal.type === 'delete' ? (
          <p>
            Delete <strong>{modal.user?.name}</strong> ({modal.user?.email})?
            This cannot be undone.
          </p>
        ) : (
          <p>
            Change <strong>{modal.user?.name}</strong> status to{' '}
            <strong>{modal.nextStatus}</strong>?
          </p>
        )}
      </Modal>
    </div>
  )
}
