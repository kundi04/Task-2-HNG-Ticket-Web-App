import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { login } from '../../utils/auth'
import Toast from '../../Components/Toast'
import './signin.scss'

const SignIn = () => {
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [showToast, setShowToast] = useState(false)
  const navigate = useNavigate()

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = e => {
    e.preventDefault()
    const res = login(form.email, form.password)
    if(res.success) {
      navigate('/dashboard')
    } else {
      setError(res.message)
      setShowToast(true)
    }
  }

  return (
    <section className="signin-section">
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input 
            id="email"
            name="email" 
            type="email" 
            value={form.email} 
            onChange={handleChange} 
            required 
          />
        </div>
        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input 
            id="password"
            name="password" 
            type="password" 
            value={form.password} 
            onChange={handleChange} 
            required 
          />
        </div>
        {error && <div className="error-message">{error}</div>}
        <button type="submit" className="submit-btn">Login</button>
      </form>
      <div className="form-footer">
        Don't have an account? <a href="/signup">Sign up</a>
      </div>
      {showToast && <Toast message={error} onClose={()=>setShowToast(false)} />}
    </section>
  )
}

export default SignIn