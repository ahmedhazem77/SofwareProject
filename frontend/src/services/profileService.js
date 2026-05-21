import api from './api'

export async function changePassword({ currentPassword, newPassword }) {
  const { data } = await api.patch('/profile/change-password', {
    currentPassword,
    newPassword,
  })
  return data
}
