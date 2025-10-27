let nextId = 1

export function getTickets() {
  const data = localStorage.getItem('ticketapp_tickets')
  return data ? JSON.parse(data) : []
}

export function saveTickets(tickets) {
  localStorage.setItem('ticketapp_tickets', JSON.stringify(tickets))
}

export function createTicket(ticketData) {
  const tickets = getTickets()
  
  // Get the next ID
  if (tickets.length > 0) {
    nextId = Math.max(...tickets.map(t => t.id)) + 1
  }
  
  const newTicket = {
    id: nextId,
    title: ticketData.title,
    description: ticketData.description,
    status: ticketData.status || 'open',
    priority: ticketData.priority || 'medium',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
  
  tickets.push(newTicket)
  saveTickets(tickets)
  nextId++
  
  return newTicket
}

export function getTicketById(id) {
  const tickets = getTickets()
  return tickets.find(ticket => ticket.id === parseInt(id))
}

export function updateTicket(id, ticketData) {
  const tickets = getTickets()
  const index = tickets.findIndex(ticket => ticket.id === parseInt(id))
  
  if (index === -1) {
    throw new Error('Ticket not found')
  }
  
  tickets[index] = {
    ...tickets[index],
    title: ticketData.title,
    description: ticketData.description,
    status: ticketData.status,
    priority: ticketData.priority,
    updatedAt: new Date().toISOString()
  }
  
  saveTickets(tickets)
  return tickets[index]
}

export function deleteTicket(id) {
  const tickets = getTickets()
  const index = tickets.findIndex(ticket => ticket.id === parseInt(id))
  
  if (index === -1) {
    throw new Error('Ticket not found')
  }
  
  const deletedTicket = tickets[index]
  tickets.splice(index, 1)
  saveTickets(tickets)
  
  return deletedTicket
}

// Initialize with sample data if no tickets exist
export function initializeSampleData() {
  const tickets = getTickets()
  
  if (tickets.length === 0) {
    const sampleTickets = [
      {
        id: nextId++,
        title: 'Login page not responsive on mobile',
        description: 'The login page layout breaks on mobile devices. The form elements are not properly aligned and the submit button is not visible.',
        status: 'open',
        priority: 'high',
        createdAt: new Date(Date.now() - 86400000).toISOString(), // 1 day ago
        updatedAt: new Date(Date.now() - 86400000).toISOString()
      },
      {
        id: nextId++,
        title: 'Add dark mode support',
        description: 'Users have requested a dark mode option for better accessibility and reduced eye strain during night time usage.',
        status: 'in_progress',
        priority: 'medium',
        createdAt: new Date(Date.now() - 172800000).toISOString(), // 2 days ago
        updatedAt: new Date(Date.now() - 86400000).toISOString()
      },
      {
        id: nextId++,
        title: 'Fix typo in FAQ section',
        description: 'There is a spelling mistake in the FAQ section under the "Account Settings" question.',
        status: 'closed',
        priority: 'low',
        createdAt: new Date(Date.now() - 259200000).toISOString(), // 3 days ago
        updatedAt: new Date(Date.now() - 172800000).toISOString()
      }
    ]
    
    saveTickets(sampleTickets)
  }
}

// Call this function to ensure sample data exists
initializeSampleData()