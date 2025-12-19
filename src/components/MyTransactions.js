import React, { useState, useEffect } from 'react';
import './MyTransactions.css';
import apiService from '../services/api';

function MyTransactions() {
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        const orders = await apiService.getFarmerTransactions();
        setTransactions(orders);
      } catch (error) {
        console.error('Error fetching transactions:', error);
      }
    };
    fetchTransactions();
  }, []);

  return (
    <div className="transactions-container">
      <h1 className="transactions-title">TRANSACTION HISTORY</h1>
      
      <div className="transactions-table">
        <div className="table-header">
          <div className="header-cell">Product Name</div>
          <div className="header-cell">Name</div>
          <div className="header-cell">Phone Number</div>
          <div className="header-cell">Delivery Address</div>
          <div className="header-cell">Quantity</div>
          <div className="header-cell">Amount</div>
        </div>
        
        {transactions.map(transaction => (
          <div key={transaction._id} className="table-row">
            <div className="table-cell">
              {transaction.items?.map(item => item.name).join(', ') || 'N/A'}
            </div>
            <div className="table-cell">{transaction.customerName || 'N/A'}</div>
            <div className="table-cell">{transaction.customerPhone || 'N/A'}</div>
            <div className="table-cell">{transaction.deliveryAddress || 'N/A'}</div>
            <div className="table-cell">
              {transaction.items?.reduce((total, item) => total + item.quantity, 0) || 0}
            </div>
            <div className="table-cell">₹{transaction.totalAmount || 0}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MyTransactions;