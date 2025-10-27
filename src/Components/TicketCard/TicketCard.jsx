import React from 'react'

const statusColors = {
  open: '#4caf50',
  in_progress: '#ffb300',
  closed: '#888'
}

const TicketCard = ({ ticket, onEdit, onDelete }) => (
  <div style={{background: '#fff', borderRadius: 16, boxShadow: '0 2px 8px #0001', padding: 20, minWidth: 260, maxWidth: 320, position: 'relative'}}>
    <div style={{position: 'absolute', top: 16, right: 16, display: 'flex', gap: 8}}>
      <button onClick={onEdit} aria-label="Edit Ticket">Edit</button>
      <button onClick={onDelete} aria-label="Delete Ticket">Delete</button>
    </div>
    <h3>{ticket.title}</h3>
    <p>{ticket.description}</p>
    <span style={{background: statusColors[ticket.status], color: '#fff', borderRadius: 8, padding: '2px 10px', fontSize: 12}}>{ticket.status.replace('_',' ')}</span>
    {ticket.priority && <div style={{marginTop: 8}}>Priority: {ticket.priority}</div>}
  </div>
)

export default TicketCard
