import React, { useState } from 'react'

const statusOptions = [
  { value: 'open', label: 'Open' },
  { value: 'in_progress', label: 'In Progress' },
  { value: 'closed', label: 'Closed' }
]

const TicketForm = ({ ticket, onSubmit, onCancel }) => {
  const [form, setForm] = useState({
    title: ticket?.title || '',
    description: ticket?.description || '',
    status: ticket?.status || 'open',
    priority: ticket?.priority || ''
  })
  const [errors, setErrors] = useState({})

  const validate = () => {
    const errs = {}
    if (!form.title.trim()) errs.title = 'Title is required.'
    if (!form.status || !['open','in_progress','closed'].includes(form.status)) errs.status = 'Status is required.'
    if (form.description && form.description.length > 200) errs.description = 'Description too long.'
    if (form.priority && form.priority.length > 20) errs.priority = 'Priority too long.'
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = e => {
    e.preventDefault()
    if (!validate()) return
    onSubmit({ ...form, id: ticket?.id || Date.now() })
  }

  return (
    <form onSubmit={handleSubmit} style={{background: '#f9f9f9', borderRadius: 16, boxShadow: '0 2px 8px #0001', padding: 24, marginBottom: 16, maxWidth: 400}}>
      <div>
        <label>Title*</label>
        <input name="title" value={form.title} onChange={handleChange} required />
        {errors.title && <div style={{color: 'red'}}>{errors.title}</div>}
      </div>
      <div>
        <label>Status*</label>
        <select name="status" value={form.status} onChange={handleChange} required>
          {statusOptions.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
        </select>
        {errors.status && <div style={{color: 'red'}}>{errors.status}</div>}
      </div>
      <div>
        <label>Description</label>
        <textarea name="description" value={form.description} onChange={handleChange} maxLength={200} />
        {errors.description && <div style={{color: 'red'}}>{errors.description}</div>}
      </div>
      <div>
        <label>Priority</label>
        <input name="priority" value={form.priority} onChange={handleChange} maxLength={20} />
        {errors.priority && <div style={{color: 'red'}}>{errors.priority}</div>}
      </div>
      <div style={{marginTop: 12}}>
        <button type="submit">{ticket ? 'Update' : 'Create'} Ticket</button>
        <button type="button" onClick={onCancel} style={{marginLeft: 8}}>Cancel</button>
      </div>
    </form>
  )
}

export default TicketForm
