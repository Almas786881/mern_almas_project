import React, { useState, useEffect } from 'react';
import './Cart.css';

function Cart({ setCurrentPage, cartItems, setCartItems }) {
  if (!cartItems || cartItems.length === 0) {
    return (
      <div className="cart-container">
        <h2 className="cart-title">Your Cart is Empty</h2>
        <div style={{textAlign: 'center', padding: '50px'}}>
          <p>No items in cart yet.</p>
          <button className="continue-shopping-btn" onClick={() => setCurrentPage && setCurrentPage('shop')}>
            Start Shopping 🛍️
          </button>
        </div>
      </div>
    );
  }

  const updateQuantity = (id, newQuantity) => {
    if (newQuantity <= 0) return;
    setCartItems(items => 
      items.map(item => 
        item.id === id ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const removeItem = (id) => {
    setCartItems(items => items.filter(item => item.id !== id));
  };

  const emptyCart = () => {
    setCartItems([]);
  };

  const getSubtotal = (item) => item.unitPrice * item.quantity;
  const getGrandTotal = () => cartItems.reduce((total, item) => total + getSubtotal(item), 0);

  return (
    <div className="cart-container">
      <h2 className="cart-title">Your Items :- {cartItems.length}</h2>
      
      <div className="cart-table">
        <div className="table-header-cart">
          <div className="header-cell-cart">S.No</div>
          <div className="header-cell-cart">Item Name</div>
          <div className="header-cell-cart">Unit Price</div>
          <div className="header-cell-cart">Quantity</div>
          <div className="header-cell-cart">Subtotal</div>
          <div className="header-cell-cart">Delete</div>
        </div>
        
        {cartItems.map((item, index) => (
          <div key={item.id} className="table-row-cart">
            <div className="table-cell-cart">{index + 1}</div>
            <div className="table-cell-cart">{item.name}</div>
            <div className="table-cell-cart">{item.unitPrice}</div>
            <div className="table-cell-cart quantity-controls">
              <button 
                className="qty-btn minus"
                onClick={() => updateQuantity(item.id, item.quantity - 1)}
              >
                -
              </button>
              <span className="quantity-display">{item.quantity}</span>
              <button 
                className="qty-btn plus"
                onClick={() => updateQuantity(item.id, item.quantity + 1)}
              >
                +
              </button>
            </div>
            <div className="table-cell-cart">{getSubtotal(item)}</div>
            <div className="table-cell-cart">
              <button 
                className="delete-btn"
                onClick={() => removeItem(item.id)}
              >
                ⊗
              </button>
            </div>
          </div>
        ))}
      </div>
      
      <div className="cart-actions">
        <div className="left-actions">
          <button className="empty-cart-btn" onClick={emptyCart}>
            Empty Cart 🛒
          </button>
          <button className="continue-shopping-btn" onClick={() => setCurrentPage && setCurrentPage('shop')}>
            Continue Shopping 🛍️
          </button>
        </div>
        
        <div className="checkout-section">
          <div className="grand-total">
            <h3>Grand total = Rs {getGrandTotal()}</h3>
            <button className="checkout-btn" onClick={() => setCurrentPage && setCurrentPage('checkout')}>Checkout →</button>
          </div>
        </div>
      </div>
      
      <div className="payment-section">
        <h3>Payment Option</h3>
        <div className="payment-options">
          <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 60'%3E%3Crect fill='%23002970' width='200' height='60'/%3E%3Ctext x='100' y='35' text-anchor='middle' fill='%23fff' font-size='20' font-weight='bold'%3EPaytm%3C/text%3E%3C/svg%3E" alt="Paytm" className="payment-logo" />
          <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 60'%3E%3Crect fill='%23000080' width='200' height='60'/%3E%3Ctext x='100' y='35' text-anchor='middle' fill='%23fff' font-size='16' font-weight='bold'%3ECOD%3C/text%3E%3C/svg%3E" alt="COD" className="payment-logo" />
        </div>
      </div>
    </div>
  );
}

export default Cart;