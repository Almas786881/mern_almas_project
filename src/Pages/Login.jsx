import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Login = () => {
  const [userType, setUserType] = useState('farmer')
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
    console.log('Login:', { userType, ...formData })
    alert(`${userType} logged in successfully!`)
    navigate('/')
  }

  return (
    <div className="login-container">
      <div className="login-form">
        <h2>Login to AgroDirect</h2>
        
        <div className="user-type-selector">
          <button 
            type="button"
            className={userType === 'farmer' ? 'active' : ''}
            onClick={() => setUserType('farmer')}
          >
            Farmer
          </button>
          <button 
            type="button"
            className={userType === 'consumer' ? 'active' : ''}
            onClick={() => setUserType('consumer')}
          >
            Consumer
          </button>
        </div>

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
          <button type="submit">Login as {userType}</button>
        </form>
      </div>
    </div>
  )
}

export default Login