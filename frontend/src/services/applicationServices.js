import api from './api'

export async function applyToJob(jobId, coverLetter = '') {
  const { data } = await api.post(`/applications/jobs/${jobId}/apply`, {
    coverLetter,
  })
  return data.application
}

export async function getMyApplications() {
  const { data } = await api.get('/applications/my')
  return data.applications || []
}

export async function getJobApplicants(jobId) {
  const { data } = await api.get(`/applications/jobs/${jobId}/applicants`)
  return data.applications || []
}

export async function updateApplicationStatus(applicationId, status) {
  const { data } = await api.patch(`/applications/${applicationId}/status`, {
    status,
  })
  return data.application
}
