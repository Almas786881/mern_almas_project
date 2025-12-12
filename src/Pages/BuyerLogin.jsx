import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'

const BuyerLogin = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  })
  const navigate = useNavigate()

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    localStorage.setItem('userType', 'buyer')
    localStorage.setItem('userEmail', formData.email)
    navigate('/marketplace')
  }

  return (
    <div className="buyer-login-container">
      <div className="buyer-login-form">
        <h2>Buyer Login</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            required
          />
          <button type="submit">Login</button>
        </form>
        <p><Link to="/">Back to Selection</Link></p>
      </div>
    </div>
  )
}

export default BuyerLogin