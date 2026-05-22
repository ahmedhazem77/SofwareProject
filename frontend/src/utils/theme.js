export const STATUS_COLORS = {
  pending: {
    bg: '#fff8e6',
    text: '#5c4a00',
    border: '#e7c855',
  },
  approved: {
    bg: 'var(--brand-light)',
    text: 'var(--brand-hover)',
    border: 'rgba(10, 102, 194, 0.25)',
  },
  open: {
    bg: 'var(--brand-light)',
    text: 'var(--brand-hover)',
    border: 'rgba(10, 102, 194, 0.25)',
  },
  closed: {
    bg: '#f3f4f6',
    text: '#4b5563',
    border: '#d1d5db',
  },
  rejected: {
    bg: '#fee2e2',
    text: '#991b1b',
    border: '#fecaca',
  },
  shortlisted: {
    bg: '#dcfce7',
    text: '#166534',
    border: '#86efac',
  },
}

export function formatRole(role) {
  const labels = {
    jobSeeker: 'Job seeker',
    recruiter: 'Recruiter',
    admin: 'Admin',
  }
  return labels[role] || role
}
