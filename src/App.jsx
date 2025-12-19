import React, { useState, useEffect } from 'react'
import Header from './components/Header'
import ProductList from './components/ProductList'
import MyProducts from './components/MyProducts'
import MyTransactions from './components/MyTransactions'
import Marketplace from './components/Marketplace'
import Cart from './components/Cart'
import Checkout from './components/Checkout'
import OrderSuccess from './components/OrderSuccess'
import LoginSelect from './components/LoginSelect'
import Login from './components/Login'
import './Styles/App.css'

function App() {
  const [userType, setUserType] = useState(null)
  const [user, setUser] = useState(null)
  const [currentPage, setCurrentPage] = useState('home')
  const [cartItems, setCartItems] = useState([])
  const [showLogin, setShowLogin] = useState(false)

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      const userData = JSON.parse(savedUser);
      setUser(userData);
      setUserType(userData.userType);
    }
  }, []);

  const handleUserTypeSelect = (type) => {
    setUserType(type)
    setShowLogin(true)
  }

  const handleLogin = (userData) => {
    setUser(userData)
    setUserType(userData.userType)
    setShowLogin(false)
    setCurrentPage('home')
  }

  const handleLogout = () => {
    localStorage.removeItem('user')
    localStorage.removeItem('token')
    setUser(null)
    setUserType(null)
    setShowLogin(false)
    setCurrentPage('home')
    setCartItems([])
  }

  const renderPage = () => {
    if (!userType) {
      return <LoginSelect onSelectUserType={handleUserTypeSelect} />
    }

    if (showLogin) {
      return <Login userType={userType} onLogin={handleLogin} />
    }

    switch(currentPage) {
      case 'products':
        return <MyProducts />
      case 'transactions':
        return <MyTransactions />
      case 'shop':
        return <Marketplace cartItems={cartItems} setCartItems={setCartItems} />
      case 'cart':
        return <Cart setCurrentPage={setCurrentPage} cartItems={cartItems} setCartItems={setCartItems} />
      case 'checkout':
        return <Checkout setCurrentPage={setCurrentPage} cartItems={cartItems} setCartItems={setCartItems} />
      case 'success':
        return <OrderSuccess onGoHome={() => setCurrentPage('home')} />
      default:
        return <ProductList />
    }
  }

  const renderHeader = () => {
    if (!userType || showLogin) return null
    return <Header currentPage={currentPage} setCurrentPage={setCurrentPage} userType={userType} user={user} onLogout={handleLogout} />
  }

  return (
    <div className="App">
      {renderHeader()}
      {renderPage()}
    </div>
  )
}

export default App