import React from 'react'
import { useNavigate } from 'react-router-dom'
import './landingPage.scss'

const LandingPage = () => {
    const navigate = useNavigate()
    return (
        <div className="landing-page">
            <section className="landing-hero">
                {/* Decorative Circle */}
                <div className="circle circle-1"></div>
                
                {/* Hero Content */}
                <div className="hero-content">
                    <h1>TicketFlow</h1>
                    <p>Your ultimate solution for seamless event ticketing and management.</p>
                    <div className="cta">
                        <button className="btn-primary" onClick={() => navigate('/signup')}>Get Started</button>
                        <button className="btn-secondary" onClick={() => navigate('/signin')}>Login</button>
                    </div>
                </div>
                
             
                
                {/* Second Decorative Circle */}
                <div className="circle circle-2"></div>
         
            
            {/* Features Section */}
            <section className="features-section">
                 <div className="feature-card">
                    <h3>Easy Ticket Management</h3>
                    <p>Create, view, edit, and delete tickets with ease.</p>
                </div>
                <div className="feature-card">
                    <h3>Secure Authentication</h3>
                    <p>Protect your data with secure login and session management.</p>
                </div>
                <div className="feature-card">
                    <h3>Responsive Design</h3>
                    <p>Enjoy a seamless experience on any device.</p>
                </div>

                
                   {/* Wavy SVG */}
                 <div className="wave">
                    <svg viewBox="0 0 1440 120" aria-hidden="true">
                        <path fill="#6366f1" fillOpacity="0.2" d="M0,64L60,74.7C120,85,240,107,360,117.3C480,128,600,128,720,112C840,96,960,64,1080,53.3C1200,43,1320,53,1380,58.7L1440,64L1440,120L1380,120C1320,120,1200,120,1080,120C960,120,840,120,720,120C600,120,480,120,360,120C240,120,120,120,60,120L0,120Z"></path>
                    </svg>
                </div> 
            </section>
               

               </section>
        </div>
    )
}

export default LandingPage