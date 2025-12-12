import React from 'react';
import './ProductCard.css';

function ProductCard({ product, onClick }) {
  const getQualityColor = (score) => {
    if (score >= 8.5) return '#4caf50';
    if (score >= 7) return '#ff9800';
    return '#f44336';
  };

  return (
    <div className="product-card" onClick={onClick}>
      <div className="product-image">
        <div className={`product-icon ${product.image}`}></div>
      </div>
      
      <div className="product-info">
        <h3>{product.name}</h3>
        <p className="farmer-name">by {product.farmer}</p>
        
        <div className="product-stats">
          <div className="stat">
            <span className="label">Price:</span>
            <span className="value">₹{product.price}/kg</span>
          </div>
          
          <div className="stat">
            <span className="label">Quality:</span>
            <span 
              className="quality-score"
              style={{ color: getQualityColor(product.qualityScore) }}
            >
              {product.qualityScore}/10
            </span>
          </div>
          
          <div className="stat">
            <span className="label">Distance:</span>
            <span className="value">{product.distance} km</span>
          </div>
          
          <div className="stat">
            <span className="label">Delivery:</span>
            <span className="value">{product.deliveryTime}</span>
          </div>
          
          <div className="rating">
            <span className="stars">★★★★★</span>
            <span className="rating-value">({product.rating})</span>
          </div>
        </div>
        
        <button className="btn btn-primary view-details">View Details</button>
      </div>
    </div>
  );
}

export default ProductCard;