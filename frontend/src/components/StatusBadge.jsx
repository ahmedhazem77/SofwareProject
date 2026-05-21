import { STATUS_COLORS } from '../utils/theme'

export default function StatusBadge({ status }) {
  const key = status?.toLowerCase()
  const colors = STATUS_COLORS[key] || STATUS_COLORS.pending

  return (
    <span
      className="status-badge"
      style={{
        background: colors.bg,
        color: colors.text,
        borderColor: colors.border,
      }}
    >
      {status}
    </span>
  )
}
