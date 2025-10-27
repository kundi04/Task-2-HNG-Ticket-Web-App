import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { signup } from '../../utils/auth'
import Toast from '../../Components/Toast'
import './signup.scss'

const SignUp = () => {
    const [form, setForm] = useState({ email: '', password: '', confirm: '' })
    const [error, setError] = useState('')
    const [showToast, setShowToast] = useState(false)
    const navigate = useNavigate()

    const handleChange = e => {
        setForm({ ...form, [e.target.name]: e.target.value })
    }

    const handleSubmit = e => {
        e.preventDefault()
        if(form.password !== form.confirm) {
            setError('Passwords do not match')
            setShowToast(true)
            return
        }
        const res = signup(form)
        if(res.success) {
            navigate('/dashboard')
        } else {
            setError(res.message)
            setShowToast(true)
        }
    }

    return (
        <section className="signup-section">
            <h2>Sign Up</h2>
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
                <div className="form-group">
                    <label htmlFor="confirm">Confirm Password</label>
                    <input 
                        id="confirm"
                        name="confirm" 
                        type="password" 
                        value={form.confirm} 
                        onChange={handleChange} 
                        required 
                    />
                </div>
                {error && <div className="error-message">{error}</div>}
                <button type="submit" className="submit-btn">Sign Up</button>
            </form>
            <div className="form-footer">
                Already have an account? <a href="/signin">Sign in</a>
            </div>
            {showToast && <Toast message={error} onClose={()=>setShowToast(false)} />}
        </section>
    )
}

export default SignUp