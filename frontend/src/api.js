const API_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000/api/v1'

export async function apiRequest(path, options = {}) {
  const token = sessionStorage.getItem('access_token')
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  })
  const data = await response.json().catch(() => ({}))
  if (!response.ok) {
    const message = data?.error?.message || data?.detail || 'Something went wrong'
    throw new Error(typeof message === 'string' ? message : 'Please check your input')
  }
  return data
}
