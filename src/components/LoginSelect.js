import React from 'react';
import './LoginSelect.css';

function LoginSelect({ onSelectUserType }) {
  return (
    <div className="login-select-container">
      <div className="login-select-card">
        <h1>Welcome to AgroCraft</h1>
        <p>Choose your login type</p>
        
        <div className="login-options">
          <button 
            className="login-option farmer"
            onClick={() => onSelectUserType('farmer')}
          >
            <span className="icon">🌾</span>
            <h3>Farmer Login</h3>
            <p>Sell your products</p>
          </button>
          
          <button 
            className="login-option consumer"
            onClick={() => onSelectUserType('consumer')}
          >
            <span className="icon">🛒</span>
            <h3>Consumer Login</h3>
            <p>Buy fresh products</p>
          </button>
        </div>
      </div>
    </div>
  );
}

export default LoginSelect;