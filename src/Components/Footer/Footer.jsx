import React from 'react'
import './footer.scss'


const Footer = () => (
  <footer className="footer">
    <div className="footer-content">
      <span>&copy; {new Date().getFullYear()} TicketFlow. All rights reserved.</span>
    </div>
  </footer>
)

export default Footer
