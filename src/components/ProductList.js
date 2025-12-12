import React from 'react';
import './ProductList.css';

function ProductList({ onSelectProduct }) {
  return (
    <div className="home-container">
      <div className="hero-banner">
        <div className="hero-content">
          <h1 className="hero-text">
            We Salute to him who labours,<br />
            so mankind <span className="highlight">can savours</span>
          </h1>
        </div>
        <div className="hero-image">
          <img src="https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=800&h=400&fit=crop" alt="Fresh Fruits and Vegetables" />
        </div>
        
        <div className="action-buttons">
          <button className="action-btn like">👍</button>
          <button className="action-btn dislike">👎</button>
          <button className="action-btn comment">💬</button>
          <button className="action-btn share">↗️</button>
        </div>
      </div>
    </div>
  );
}

export default ProductList;