import StatusBadge from './StatusBadge'

function formatStatus(status) {
  if (!status) return 'Pending'
  return status.charAt(0).toUpperCase() + status.slice(1)
}

export default function ApplicationStatusBadge({ status }) {
  return <StatusBadge status={formatStatus(status)} />
}
