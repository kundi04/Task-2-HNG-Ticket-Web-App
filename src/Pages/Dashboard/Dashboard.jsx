import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { getTickets } from '../../utils/ticketUtils'
import './dashboard.scss'

const Dashboard = () => {
  const tickets = getTickets()
  const total = tickets.length
  const open = tickets.filter(t => t.status === 'open').length
  const inProgress = tickets.filter(t => t.status === 'in_progress').length
  const resolved = tickets.filter(t => t.status === 'closed').length
  const navigate = useNavigate()

  const handleLogout = () => {
    localStorage.removeItem('ticketapp_session')
    navigate('/signin')
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  return (
    <section className="dashboard-section">
      {/* Decorative Elements */}
      <div className="decorative-circle circle-1"></div>
      <div className="decorative-circle circle-2"></div>
      
      {/* Header Section */}
      <div className="dashboard-header">
        <h1>Dashboard</h1>
        <button className="logout-btn" onClick={handleLogout}>Logout</button>
      </div>
      
      {/* Stats Section */}
      <div className="stats-container">
        <div className="stats">
          <div className="stat-card total">
            <div className="stat-icon">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M9 5H7C5.89543 5 5 5.89543 5 7V19C5 20.1046 5.89543 21 7 21H17C18.1046 21 19 20.1046 19 19V7C19 5.89543 18.1046 5 17 5H15M9 5C9 6.10457 9.89543 7 11 7H13C14.1046 7 15 6.10457 15 5M9 5C9 3.89543 9.89543 3 11 3H13C14.1046 3 15 3.89543 15 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <h3>Total Tickets</h3>
            <p>{total}</p>
          </div>
          <div className="stat-card open">
            <div className="stat-icon">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <h3>Open Tickets</h3>
            <p>{open}</p>
          </div>
          <div className="stat-card in-progress">
            <div className="stat-icon">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 8V12L15 15M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <h3>In Progress</h3>
            <p>{inProgress}</p>
          </div>
          <div className="stat-card resolved">
            <div className="stat-icon">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <h3>Resolved Tickets</h3>
            <p>{resolved}</p>
          </div>
        </div>
      </div>
      
      {/* Tickets Table Section */}
      <div className="tickets-table-section">
        <div className="section-header">
          <h2>Recent Tickets</h2>
          <div className="action-buttons">
            <Link to="/tickets" className="action-btn secondary">View All Tickets</Link>
            <Link to="/tickets/new" className="action-btn primary">Create New Ticket</Link>
          </div>
        </div>
        
        <div className="table-container">
          <table className="tickets-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Title</th>
                <th>Description</th>
                <th>Status</th>
                <th>Created Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {tickets.slice(0, 5).map(ticket => (
                <tr key={ticket.id} className={`status-${ticket.status}`}>
                  <td className="ticket-id">#{ticket.id}</td>
                  <td className="ticket-title">{ticket.title}</td>
                  <td className="ticket-description">{ticket.description}</td>
                  <td className="ticket-status">
                    <span className={`status-badge ${ticket.status}`}>
                      {ticket.status === 'open' ? 'Open' : ticket.status === 'in_progress' ? 'In Progress' : 'Closed'}
                    </span>
                  </td>
                  <td className="ticket-date">{formatDate(ticket.createdAt)}</td>
                  <td className="ticket-actions">
                    <Link to={`/tickets/${ticket.id}`} className="action-link">View</Link>
                    <Link to={`/tickets/${ticket.id}/edit`} className="action-link">Edit</Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      
      {/* Wavy SVG Background */}
      <div className="wave-background">
        <svg viewBox="0 0 1440 320" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path fill="#6366f1" fillOpacity="0.1" d="M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,122.7C672,117,768,139,864,138.7C960,139,1056,117,1152,106.7C1248,96,1344,96,1392,96L1440,96L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
        </svg>
      </div>
    </section>
  )
}

export default Dashboard