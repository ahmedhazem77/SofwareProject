import api from './api'

export async function getProfile() {
  const { data } = await api.get('/profile')
  return data.user
}

export async function updateProfile(updates) {
  const { data } = await api.patch('/profile', updates)
  return data.user
}

export async function extractSkillsFromProfile(text) {
  const { data } = await api.post('/profile/extract-skills', { text })
  return data.skills
}

export async function changePassword({ currentPassword, newPassword }) {
  const { data } = await api.patch('/profile/change-password', {
    currentPassword,
    newPassword,
  })
  return data
}
