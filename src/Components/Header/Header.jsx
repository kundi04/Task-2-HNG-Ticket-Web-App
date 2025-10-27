import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import './header.scss'

const Header = () => {
  const navigate = useNavigate()
  const session = localStorage.getItem('ticketapp_session')

  const handleLogout = () => {
    localStorage.removeItem('ticketapp_session')
    navigate('/signin')
  }

  return (
    <header className="header">
      <div className="header-content">
        <div className="logo">
          <Link to="/" className="logo-link">
            <h2>TicketFlow</h2>
          </Link>
        </div>

        <div className="nav-actions">
          {!session ? (
            <>
              <button onClick={() => navigate('/signin')} className="nav-btn secondary">Login</button>
              <button onClick={() => navigate('/signup')} className="nav-btn primary">Get Started</button>
            </>
          ) : (
            <button onClick={handleLogout} className="logout-btn" aria-label="Logout">Logout</button>
          )}
        </div>
      </div>
    </header>
  )
}

export default Header