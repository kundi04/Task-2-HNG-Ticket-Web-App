import React, { useEffect } from 'react'

const Toast = ({ message, onClose, type = 'error' }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000)
    return () => clearTimeout(timer)
  }, [onClose])
  return (
    <div style={{position: 'fixed', bottom: 32, right: 32, background: type === 'error' ? '#f44336' : '#4caf50', color: '#fff', padding: '12px 24px', borderRadius: 8, boxShadow: '0 2px 8px #0003', zIndex: 1000}}>
      {message}
    </div>
  )
}

export default Toast
