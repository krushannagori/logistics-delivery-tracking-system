import api from './api'

export async function login(email, password) {
  const { data } = await api.post('/api/auth/login', { email, password })
  localStorage.setItem('token', data.token)
  localStorage.setItem('user', JSON.stringify(data))
  return data
}

export async function register(fullName, email, password, role = 'CUSTOMER') {
  const { data } = await api.post('/api/auth/register', { fullName, email, password, role })
  return data
}

export function logout() {
  localStorage.removeItem('token')
  localStorage.removeItem('user')
}

export function getCurrentUser() {
  const raw = localStorage.getItem('user')
  return raw ? JSON.parse(raw) : null
}
