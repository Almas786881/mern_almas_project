import React from 'react'
import { Link } from 'react-router-dom'

const LoginSelect = () => {
  return (
    <div className="login-select-container">
      <div className="login-header">
        <h1>AgroDirect</h1>
        <p>Connect Farmers & Buyers</p>
      </div>
      
      <div className="login-options">
        <Link to="/farmer-login" className="login-option farmer">
          <h2>Farmer</h2>
          <p>Upload & Sell Products</p>
        </Link>
        
        <Link to="/buyer-login" className="login-option buyer">
          <h2>Buyer</h2>
          <p>Search & Buy Products</p>
        </Link>
      </div>
    </div>
  )
}

export default LoginSelect