import React, { useState } from 'react';
import './Checkout.css';

function Checkout({ setCurrentPage }) {
  const [cartItems] = useState([
    { id: 1, name: 'Ramlal Potato', unitPrice: 12, quantity: 2 }
  ]);
  
  const [address, setAddress] = useState({
    name: '',
    phone: '',
    address: '',
    city: '',
    pincode: ''
  });

  const getGrandTotal = () => cartItems.reduce((total, item) => total + (item.unitPrice * item.quantity), 0);

  const handlePlaceOrder = () => {
    if (address.name && address.phone && address.address) {
      setCurrentPage('success');
    } else {
      alert('Please fill all required fields');
    }
  };

  return (
    <div className="checkout-container">
      <h2>Checkout</h2>
      
      <div className="checkout-content">
        <div className="order-summary">
          <h3>Order Summary</h3>
          <div className="items-list">
            {cartItems.map(item => (
              <div key={item.id} className="checkout-item">
                <span className="item-name">{item.name}</span>
                <span className="item-details">₹{item.unitPrice} x {item.quantity}</span>
                <span className="item-total">₹{item.unitPrice * item.quantity}</span>
              </div>
            ))}
          </div>
          <div className="total-section">
            <h3>Total: ₹{getGrandTotal()}</h3>
          </div>
        </div>

        <div className="address-form">
          <h3>Delivery Address</h3>
          <input
            type="text"
            placeholder="Full Name *"
            value={address.name}
            onChange={(e) => setAddress({...address, name: e.target.value})}
          />
          <input
            type="tel"
            placeholder="Phone Number *"
            value={address.phone}
            onChange={(e) => setAddress({...address, phone: e.target.value})}
          />
          <textarea
            placeholder="Complete Address *"
            value={address.address}
            onChange={(e) => setAddress({...address, address: e.target.value})}
          />
          <input
            type="text"
            placeholder="City"
            value={address.city}
            onChange={(e) => setAddress({...address, city: e.target.value})}
          />
          <input
            type="text"
            placeholder="Pincode"
            value={address.pincode}
            onChange={(e) => setAddress({...address, pincode: e.target.value})}
          />
        </div>
      </div>

      <div className="checkout-actions">
        <button className="back-btn" onClick={() => setCurrentPage('home')}>
          Back to Home
        </button>
        <button className="place-order-btn" onClick={handlePlaceOrder}>
          Place Order
        </button>
      </div>
    </div>
  );
}

export default Checkout;