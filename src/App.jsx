import React, { useState } from 'react'
import Header from './components/Header'
import ProductList from './components/ProductList'
import MyProducts from './components/MyProducts'
import MyTransactions from './components/MyTransactions'
import Marketplace from './components/Marketplace'
import Cart from './components/Cart'
import Checkout from './components/Checkout'
import OrderSuccess from './components/OrderSuccess'
import LoginSelect from './components/LoginSelect'
import './Styles/App.css'

function App() {
  const [userType, setUserType] = useState(null)
  const [currentPage, setCurrentPage] = useState('home')
  const [cartItems, setCartItems] = useState([])

  const handleUserTypeSelect = (type) => {
    setUserType(type)
    setCurrentPage('home')
  }

  const renderPage = () => {
    if (!userType) {
      return <LoginSelect onSelectUserType={handleUserTypeSelect} />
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
        return <Checkout setCurrentPage={setCurrentPage} />
      case 'success':
        return <OrderSuccess onGoHome={() => setCurrentPage('home')} />
      default:
        return <ProductList />
    }
  }

  const renderHeader = () => {
    if (!userType) return null
    return <Header currentPage={currentPage} setCurrentPage={setCurrentPage} userType={userType} />
  }

  return (
    <div className="App">
      {renderHeader()}
      {renderPage()}
    </div>
  )
}

export default App