import React, { useState } from 'react';
import './Checkout.css';
import apiService from '../services/api';

function Checkout({ setCurrentPage, cartItems, setCartItems }) {
  const [loading, setLoading] = useState(false);
  
  const [address, setAddress] = useState({
    name: '',
    phone: '',
    address: '',
    city: '',
    pincode: ''
  });

  const getGrandTotal = () => cartItems.reduce((total, item) => total + (item.unitPrice * item.quantity), 0);

  const handlePlaceOrder = async () => {
    if (!address.name || !address.phone || !address.address) {
      alert('Please fill all required fields');
      return;
    }

    setLoading(true);
    try {
      const orderData = {
        items: cartItems.map(item => ({
          productId: item.id,
          name: item.name,
          quantity: item.quantity,
          unitPrice: item.unitPrice
        })),
        totalAmount: getGrandTotal(),
        customerEmail: 'customer@example.com', // You can get this from login state
        customerName: address.name,
        customerPhone: address.phone,
        deliveryAddress: `${address.address}, ${address.city} - ${address.pincode}`,
        paymentMethod: 'cod'
      };

      await apiService.createOrder(orderData);
      setCartItems([]);
      setCurrentPage('success');
    } catch (error) {
      alert('Order failed: ' + error.message);
    } finally {
      setLoading(false);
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
        <button className="place-order-btn" onClick={handlePlaceOrder} disabled={loading}>
          {loading ? 'Placing Order...' : 'Place Order'}
        </button>
      </div>
    </div>
  );
}

export default Checkout;