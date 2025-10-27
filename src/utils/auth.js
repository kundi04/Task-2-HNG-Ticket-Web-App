export function isAuthenticated() {
  return !!localStorage.getItem('ticketapp_session')
}

export function login(email, password) {
  // Example: Accept any email/password for demo, but you can hardcode a test user
  if(email === 'test@ticket.com' && password === 'password123') {
    localStorage.setItem('ticketapp_session', JSON.stringify({ email }))
    return { success: true }
  }
  return { success: false, message: 'Invalid credentials' }
}

export function signup(data) {
  // Accept any signup for demo, but you can add more logic
  if(!data.email || !data.password) return { success: false, message: 'Email and password required' }
  localStorage.setItem('ticketapp_session', JSON.stringify({ email: data.email }))
  return { success: true }
}

export function logout() {
  localStorage.removeItem('ticketapp_session')
}
