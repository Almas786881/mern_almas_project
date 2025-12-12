import React from 'react';
import './ProductDetail.css';

function ProductDetail({ product, onBack }) {
  const competitors = [
    { farmer: 'Suresh Patel', price: 48, distance: 15, rating: 4.3 },
    { farmer: 'Meera Devi', price: 42, distance: 20, rating: 4.6 },
    { farmer: 'Vikram Singh', price: 50, distance: 10, rating: 4.1 }
  ];

  return (
    <div className="product-detail">
      <div className="container">
        <button className="btn btn-secondary back-btn" onClick={onBack}>
          ← Back to Products
        </button>

        <div className="detail-grid">
          <div className="product-main">
            <div className="product-header">
              <div className={`large-icon ${product.image}`}></div>
              <div className="header-info">
                <h1>{product.name}</h1>
                <p className="farmer-info">Sold by: <strong>{product.farmer}</strong></p>
                <div className="price-tag">₹{product.price}/kg</div>
              </div>
            </div>

            <div className="quality-metrics">
              <h3>Quality Metrics</h3>
              <div className="metrics-grid">
                <div className="metric">
                  <span className="metric-label">Freshness</span>
                  <div className="metric-bar">
                    <div className="bar-fill" style={{width: `${product.freshness * 10}%`}}></div>
                  </div>
                  <span className="metric-value">{product.freshness}/10</span>
                </div>
                
                <div className="metric">
                  <span className="metric-label">Moisture Level</span>
                  <div className="metric-bar">
                    <div className="bar-fill" style={{width: `${product.moistureLevel}%`}}></div>
                  </div>
                  <span className="metric-value">{product.moistureLevel}%</span>
                </div>
                
                <div className="metric">
                  <span className="metric-label">Days Since Harvest</span>
                  <span className="harvest-days">{product.daysSinceHarvest} days</span>
                </div>
              </div>
            </div>

            <div className="delivery-info">
              <h3>Delivery Information</h3>
              <div className="delivery-stats">
                <div className="delivery-stat">
                  <span className="stat-icon">📍</span>
                  <span>Distance: {product.distance} km</span>
                </div>
                <div className="delivery-stat">
                  <span className="stat-icon">🚚</span>
                  <span>Delivery Time: {product.deliveryTime}</span>
                </div>
                <div className="delivery-stat">
                  <span className="stat-icon">⭐</span>
                  <span>Rating: {product.rating}/5</span>
                </div>
              </div>
            </div>
          </div>

          <div className="sidebar">
            <div className="price-comparison">
              <h3>Price Comparison</h3>
              <div className="current-seller">
                <div className="seller-row selected">
                  <span className="seller-name">{product.farmer}</span>
                  <span className="seller-price">₹{product.price}</span>
                  <span className="current-tag">Current</span>
                </div>
              </div>
              
              <div className="other-sellers">
                {competitors.map((seller, index) => (
                  <div key={index} className="seller-row">
                    <span className="seller-name">{seller.farmer}</span>
                    <span className="seller-price">₹{seller.price}</span>
                    <span className="seller-distance">{seller.distance}km</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="action-buttons">
              <button className="btn btn-primary order-btn">Order Now</button>
              <button className="btn btn-secondary contact-btn">Contact Farmer</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;