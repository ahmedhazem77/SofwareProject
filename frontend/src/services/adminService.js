import api from './api'

export async function fetchAdminStats() {
  const { data } = await api.get('/admin/stats')
  return data.stats
}

export async function fetchUsers(params = {}) {
  const { data } = await api.get('/users', { params })
  return { users: data.users, total: data.total }
}

export async function updateUserStatus(userId, status) {
  const { data } = await api.patch(`/users/${userId}/status`, { status })
  return data.user
}

export async function deleteUser(userId) {
  await api.delete(`/users/${userId}`)
}

export async function fetchJobs(params = {}) {
  const { data } = await api.get('/jobs', { params })
  return { jobs: data.jobs, total: data.total }
}

export async function deleteJob(jobId) {
  await api.delete(`/jobs/${jobId}`)
}

export async function fetchMyJobs() {
  const { data } = await api.get('/jobs/my-jobs')
  return data.jobs
}

export async function fetchApplicantCount(jobId) {
  const { data } = await api.get(`/applications/jobs/${jobId}/applicants`)
  return data.applications?.length ?? 0
}
