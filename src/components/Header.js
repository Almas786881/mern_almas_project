import React from 'react';
import './Header.css';

function Header({ currentPage, setCurrentPage, userType, user, onLogout }) {
  return (
    <>
      <header className="top-header">
        <div className="container">
          <div className="top-nav">
            <div className="logo">
              <span className="logo-icon">🌱</span>
              <span className="logo-text">AGROCRAFT</span>
            </div>
            <div className="user-section">
              <span className="settings">Settings ▼</span>
              <span className="user-name">Hello, {user?.name || 'User'}</span>
              <button className="logout-btn" onClick={onLogout}>Logout</button>
            </div>
          </div>
        </div>
      </header>
      
      <nav className="main-nav">
        <div className="container">
          <div className="nav-items">
            {userType === 'farmer' ? (
              <>
                <button 
                  onClick={() => setCurrentPage('home')} 
                  className={`nav-item ${currentPage === 'home' ? 'active' : ''}`}
                >
                  <span className="nav-icon">🏠</span>
                  Home
                </button>
                <button 
                  onClick={() => setCurrentPage('products')} 
                  className={`nav-item ${currentPage === 'products' ? 'active' : ''}`}
                >
                  <span className="nav-icon">🌿</span>
                  My Products
                </button>
                <button 
                  onClick={() => setCurrentPage('transactions')} 
                  className={`nav-item ${currentPage === 'transactions' ? 'active' : ''}`}
                >
                  <span className="nav-icon">💱</span>
                  My Transactions
                </button>
              </>
            ) : (
              <>
                <button 
                  onClick={() => setCurrentPage('home')} 
                  className={`nav-item ${currentPage === 'home' ? 'active' : ''}`}
                >
                  <span className="nav-icon">🏠</span>
                  Home
                </button>
                <button 
                  onClick={() => setCurrentPage('shop')} 
                  className={`nav-item ${currentPage === 'shop' ? 'active' : ''}`}
                >
                  <span className="nav-icon">🛒</span>
                  Shop
                </button>
                <button 
                  onClick={() => setCurrentPage('cart')} 
                  className={`nav-item ${currentPage === 'cart' ? 'active' : ''}`}
                >
                  <span className="nav-icon">📦</span>
                  Cart
                </button>
              </>
            )}

          </div>
        </div>
      </nav>
    </>
  );
}

export default Header;