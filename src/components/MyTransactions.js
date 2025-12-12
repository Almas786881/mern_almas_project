import React from 'react';
import './MyTransactions.css';

function MyTransactions() {
  const transactions = [
    {
      id: 1,
      productName: 'Arpit Grapes',
      name: 'Almas',
      phoneNumber: '1234567890',
      deliveryAddress: 'Raj Uday 234',
      quantity: 1,
      amount: 56
    },
    {
      id: 2,
      productName: 'Ansh Custard Apple',
      name: 'Almas',
      phoneNumber: '1234567890',
      deliveryAddress: 'Raj Uday 234',
      quantity: 1,
      amount: 45
    },
    {
      id: 3,
      productName: 'Abhi Strawberry',
      name: 'Almas',
      phoneNumber: '1234567890',
      deliveryAddress: 'I am Hungry',
      quantity: 1,
      amount: 25
    }
  ];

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
          <div key={transaction.id} className="table-row">
            <div className="table-cell">{transaction.productName}</div>
            <div className="table-cell">{transaction.name}</div>
            <div className="table-cell">{transaction.phoneNumber}</div>
            <div className="table-cell">{transaction.deliveryAddress}</div>
            <div className="table-cell">{transaction.quantity}</div>
            <div className="table-cell">{transaction.amount}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MyTransactions;