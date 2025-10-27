import React from 'react'
import { Navigate } from 'react-router-dom'

const ProtectedRoute = ({ children }) => {
  const session = localStorage.getItem('ticketapp_session')
  if (!session) {
    return <Navigate to="/signin" replace />
  }
  return children
}

export default ProtectedRoute
