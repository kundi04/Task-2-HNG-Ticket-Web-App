import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { getTickets, createTicket, updateTicket, deleteTicket } from '../../utils/ticketUtils'
import Toast from '../../Components/Toast'
import './tickets.scss'

const TicketManagement = () => {
  const [tickets, setTickets] = useState([])
  const [loading, setLoading] = useState(true)
  const [showToast, setShowToast] = useState(false)
  const [toastMessage, setToastMessage] = useState('')
  const [toastType, setToastType] = useState('success')
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [showEditForm, setShowEditForm] = useState(false)
  const [currentTicket, setCurrentTicket] = useState(null)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
  const [ticketToDelete, setTicketToDelete] = useState(null)
  const [formErrors, setFormErrors] = useState({})
  
  // Form state
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    status: 'open',
    priority: 'medium'
  })
  
  const navigate = useNavigate()

  useEffect(() => {
    // Check if user is logged in
    const session = localStorage.getItem('ticketapp_session')
    if (!session) {
      navigate('/signin')
      return
    }
    
    // Load tickets
    const loadTickets = () => {
      try {
        const ticketData = getTickets()
        setTickets(ticketData)
        setLoading(false)
      } catch (error) {
        console.error('Error loading tickets:', error)
        showToastMessage('Failed to load tickets', 'error')
        setLoading(false)
      }
    }
    
    loadTickets()
  }, [navigate])

  const showToastMessage = (message, type = 'success') => {
    setToastMessage(message)
    setToastType(type)
    setShowToast(true)
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    
    // Clear error for this field if it exists
    if (formErrors[name]) {
      setFormErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  const validateForm = () => {
    const errors = {}
    
    if (!formData.title.trim()) {
      errors.title = 'Title is required'
    } else if (formData.title.trim().length < 3) {
      errors.title = 'Title must be at least 3 characters'
    }
    
    if (!formData.description.trim()) {
      errors.description = 'Description is required'
    } else if (formData.description.trim().length < 10) {
      errors.description = 'Description must be at least 10 characters'
    }
    
    setFormErrors(errors)
    return Object.keys(errors).length === 0
  }

  const handleCreateTicket = (e) => {
    e.preventDefault()
    
    if (!validateForm()) {
      showToastMessage('Please fix the errors in the form', 'error')
      return
    }
    
    try {
      const newTicket = createTicket(formData)
      setTickets(prev => [...prev, newTicket])
      setFormData({
        title: '',
        description: '',
        status: 'open',
        priority: 'medium'
      })
      setShowCreateForm(false)
      showToastMessage('Ticket created successfully', 'success')
    } catch (error) {
      console.error('Error creating ticket:', error)
      showToastMessage('Failed to create ticket', 'error')
    }
  }

  const handleEditTicket = (ticket) => {
    setCurrentTicket(ticket)
    setFormData({
      title: ticket.title,
      description: ticket.description,
      status: ticket.status,
      priority: ticket.priority || 'medium'
    })
    setShowEditForm(true)
  }

  const handleUpdateTicket = (e) => {
    e.preventDefault()
    
    if (!validateForm()) {
      showToastMessage('Please fix the errors in the form', 'error')
      return
    }
    
    try {
      const updatedTicket = updateTicket(currentTicket.id, formData)
      setTickets(prev => prev.map(ticket => 
        ticket.id === currentTicket.id ? updatedTicket : ticket
      ))
      setShowEditForm(false)
      setCurrentTicket(null)
      showToastMessage('Ticket updated successfully', 'success')
    } catch (error) {
      console.error('Error updating ticket:', error)
      showToastMessage('Failed to update ticket', 'error')
    }
  }

  const handleDeleteClick = (ticket) => {
    setTicketToDelete(ticket)
    setShowDeleteConfirm(true)
  }

  const handleConfirmDelete = () => {
    try {
      deleteTicket(ticketToDelete.id)
      setTickets(prev => prev.filter(ticket => ticket.id !== ticketToDelete.id))
      setShowDeleteConfirm(false)
      setTicketToDelete(null)
      showToastMessage('Ticket deleted successfully', 'success')
    } catch (error) {
      console.error('Error deleting ticket:', error)
      showToastMessage('Failed to delete ticket', 'error')
    }
  }

  const handleCancelDelete = () => {
    setShowDeleteConfirm(false)
    setTicketToDelete(null)
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'open': return '#10b981'
      case 'in_progress': return '#f59e0b'
      case 'closed': return '#6b7280'
      default: return '#6366f1'
    }
  }

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return '#ef4444'
      case 'medium': return '#f59e0b'
      case 'low': return '#3b82f6'
      default: return '#6b7280'
    }
  }

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading tickets...</p>
      </div>
    )
  }

  return (
    <section className="ticket-management">
      {/* Decorative Elements */}
      <div className="decorative-circle circle-1"></div>
      <div className="decorative-circle circle-2"></div>
      
      {/* Header Section */}
      <div className="section-header">
        <h1></h1>
        <button 
          className="create-btn" 
          onClick={() => setShowCreateForm(true)}
        >
          Create New Ticket
        </button>
      </div>
      
      {/* Tickets List */}
      <div className="tickets-container">
        {tickets.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M9 5H7C5.89543 5 5 5.89543 5 7V19C5 20.1046 5.89543 21 7 21H17C18.1046 21 19 20.1046 19 19V7C19 5.89543 18.1046 5 17 5H15M9 5C9 6.10457 9.89543 7 11 7H13C14.1046 7 15 6.10457 15 5M9 5C9 3.89543 9.89543 3 11 3H13C14.1046 3 15 3.89543 15 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <h2>No tickets yet</h2>
            <p>Create your first ticket to get started</p>
            <button 
              className="create-btn" 
              onClick={() => setShowCreateForm(true)}
            >
              Create Your First Ticket
            </button>
          </div>
        ) : (
          <div className="tickets-grid">
            {tickets.map(ticket => (
              <div key={ticket.id} className="ticket-card">
                <div className="ticket-header">
                  <h3 className="ticket-title">{ticket.title}</h3>
                  <div className="ticket-id">#{ticket.id}</div>
                </div>
                
                <div className="ticket-body">
                  <p className="ticket-description">{ticket.description}</p>
                  
                  <div className="ticket-meta">
                    <div className="ticket-status">
                      <span 
                        className="status-badge" 
                        style={{ backgroundColor: `${getStatusColor(ticket.status)}20`, color: getStatusColor(ticket.status) }}
                      >
                        {ticket.status === 'open' ? 'Open' : ticket.status === 'in_progress' ? 'In Progress' : 'Closed'}
                      </span>
                    </div>
                    
                    {ticket.priority && (
                      <div className="ticket-priority">
                        <span 
                          className="priority-badge" 
                          style={{ backgroundColor: `${getPriorityColor(ticket.priority)}20`, color: getPriorityColor(ticket.priority) }}
                        >
                          {ticket.priority.charAt(0).toUpperCase() + ticket.priority.slice(1)} Priority
                        </span>
                      </div>
                    )}
                  </div>
                  
                  <div className="ticket-date">
                    Created: {formatDate(ticket.createdAt)}
                  </div>
                </div>
                
                <div className="ticket-actions">
                  <button 
                    className="action-btn edit"
                    onClick={() => handleEditTicket(ticket)}
                  >
                    Edit
                  </button>
                  <button 
                    className="action-btn delete"
                    onClick={() => handleDeleteClick(ticket)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      
      {/* Create Ticket Modal */}
      {showCreateForm && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h2>Create New Ticket</h2>
              <button 
                className="close-btn"
                onClick={() => setShowCreateForm(false)}
              >
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </div>
            
            <form onSubmit={handleCreateTicket} className="ticket-form">
              <div className="form-group">
                <label htmlFor="title">Title</label>
                <input
                  type="text"
                  id="title"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  className={formErrors.title ? 'error' : ''}
                />
                {formErrors.title && <span className="error-message">{formErrors.title}</span>}
              </div>
              
              <div className="form-group">
                <label htmlFor="description">Description</label>
                <textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  rows="4"
                  className={formErrors.description ? 'error' : ''}
                ></textarea>
                {formErrors.description && <span className="error-message">{formErrors.description}</span>}
              </div>
              
              <div className="form-group">
                <label htmlFor="status">Status</label>
                <select
                  id="status"
                  name="status"
                  value={formData.status}
                  onChange={handleInputChange}
                >
                  <option value="open">Open</option>
                  <option value="in_progress">In Progress</option>
                  <option value="closed">Closed</option>
                </select>
              </div>
              
              <div className="form-group">
                <label htmlFor="priority">Priority</label>
                <select
                  id="priority"
                  name="priority"
                  value={formData.priority}
                  onChange={handleInputChange}
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
              </div>
              
              <div className="form-actions">
                <button type="button" onClick={() => setShowCreateForm(false)} className="cancel-btn">
                  Cancel
                </button>
                <button type="submit" className="submit-btn">
                  Create Ticket
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      
      {/* Edit Ticket Modal */}
      {showEditForm && currentTicket && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h2>Edit Ticket</h2>
              <button 
                className="close-btn"
                onClick={() => setShowEditForm(false)}
              >
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </div>
            
            <form onSubmit={handleUpdateTicket} className="ticket-form">
              <div className="form-group">
                <label htmlFor="title">Title</label>
                <input
                  type="text"
                  id="title"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  className={formErrors.title ? 'error' : ''}
                />
                {formErrors.title && <span className="error-message">{formErrors.title}</span>}
              </div>
              
              <div className="form-group">
                <label htmlFor="description">Description</label>
                <textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  rows="4"
                  className={formErrors.description ? 'error' : ''}
                ></textarea>
                {formErrors.description && <span className="error-message">{formErrors.description}</span>}
              </div>
              
              <div className="form-group">
                <label htmlFor="status">Status</label>
                <select
                  id="status"
                  name="status"
                  value={formData.status}
                  onChange={handleInputChange}
                >
                  <option value="open">Open</option>
                  <option value="in_progress">In Progress</option>
                  <option value="closed">Closed</option>
                </select>
              </div>
              
              <div className="form-group">
                <label htmlFor="priority">Priority</label>
                <select
                  id="priority"
                  name="priority"
                  value={formData.priority}
                  onChange={handleInputChange}
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
              </div>
              
              <div className="form-actions">
                <button type="button" onClick={() => setShowEditForm(false)} className="cancel-btn">
                  Cancel
                </button>
                <button type="submit" className="submit-btn">
                  Update Ticket
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      
      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && ticketToDelete && (
        <div className="modal-overlay">
          <div className="modal-content delete-modal">
            <div className="modal-header">
              <h2>Confirm Delete</h2>
            </div>
            
            <div className="modal-body">
              <p>Are you sure you want to delete this ticket?</p>
              <div className="ticket-preview">
                <h3>{ticketToDelete.title}</h3>
                <p>{ticketToDelete.description}</p>
              </div>
              <p className="warning">This action cannot be undone.</p>
            </div>
            
            <div className="modal-actions">
              <button onClick={handleCancelDelete} className="cancel-btn">
                Cancel
              </button>
              <button onClick={handleConfirmDelete} className="delete-btn">
                Delete Ticket
              </button>
            </div>
          </div>
        </div>
      )}
      
      {/* Toast Notification */}
      {showToast && (
        <Toast 
          message={toastMessage} 
          type={toastType}
          onClose={() => setShowToast(false)} 
        />
      )}
      
      {/* Wavy SVG Background */}
      <div className="wave-background">
        <svg viewBox="0 0 1440 320" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path fill="#6366f1" fillOpacity="0.1" d="M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,122.7C672,117,768,139,864,138.7C960,139,1056,117,1152,106.7C1248,96,1344,96,1392,96L1440,96L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
        </svg>
      </div>
    </section>
  )
}

export default TicketManagement