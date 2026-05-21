/** Shared status / role colors for badges and UI */
export const STATUS_COLORS = {
  pending: { bg: '#fff8e6', text: '#5c4a00', border: '#e7c855' },
  approved: { bg: '#e8f5e9', text: '#1b5e20', border: '#81c784' },
  rejected: { bg: '#ffebee', text: '#b71c1c', border: '#e57373' },
  open: { bg: '#e8f3ff', text: '#004182', border: '#90caf9' },
  closed: { bg: '#f3f2ef', text: '#666', border: '#d0d7de' },
  shortlisted: { bg: '#e8f5e9', text: '#1b5e20', border: '#81c784' },
}

export const ROLE_LABELS = {
  jobSeeker: 'Job Seeker',
  recruiter: 'Recruiter',
  admin: 'Admin',
}

export function formatRole(role) {
  return ROLE_LABELS[role] || role
}

export function formatStatus(status) {
  if (!status) return '—'
  return status.charAt(0).toUpperCase() + status.slice(1)
}
