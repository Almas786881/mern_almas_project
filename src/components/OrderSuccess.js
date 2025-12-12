import React from 'react';
import './OrderSuccess.css';

function OrderSuccess({ onGoHome }) {
  return (
    <div className="order-success-container">
      <div className="success-content">
        <h1 className="success-title">Success</h1>
        <h2 className="success-message">Product Successfully Added</h2>
        <p className="thank-you">Thankyou For Shopping With Us.</p>
        <button className="go-home-btn" onClick={onGoHome}>
          Go To Home
        </button>
      </div>
      
      <footer className="success-footer">
        <div className="payment-section-footer">
          <h3>Payment Option</h3>
          <div className="payment-logos">
            <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 40'%3E%3Crect fill='%23002970' width='120' height='40'/%3E%3Ctext x='60' y='25' text-anchor='middle' fill='%23fff' font-size='14' font-weight='bold'%3EPaytm%3C/text%3E%3C/svg%3E" alt="Paytm" />
            <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 40'%3E%3Crect fill='%23000080' width='120' height='40'/%3E%3Ctext x='60' y='25' text-anchor='middle' fill='%23fff' font-size='12' font-weight='bold'%3ECOD%3C/text%3E%3C/svg%3E" alt="COD" />
          </div>
        </div>
        
        <div className="social-icons">
          <span className="social-icon">📘</span>
          <span className="social-icon">🐦</span>
          <span className="social-icon">📷</span>
          <span className="social-icon">🔗</span>
          <span className="social-icon">✉️</span>
        </div>
        
        <div className="footer-text">
          <p><span className="company-link">AgroCraft Corporation</span> is a Multitrading Company for farmers ang traders</p>
          <p>Copy All right Reverserd. Agrotech</p>
        </div>
        
        <div className="action-buttons-footer">
          <button className="action-btn-footer like">👍</button>
          <button className="action-btn-footer dislike">👎</button>
          <button className="action-btn-footer comment">💬</button>
        </div>
      </footer>
    </div>
  );
}

export default OrderSuccess;