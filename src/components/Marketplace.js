import React, { useState, useEffect } from 'react';
import './Marketplace.css';

function Marketplace({ cartItems, setCartItems }) {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch('http://localhost:5001/api/products');
        if (response.ok) {
          const data = await response.json();
          setProducts(data);
        }
      } catch (error) {
        console.error('Error fetching products:', error);
      }
    };

    fetchProducts();
  }, []);

  const [quantities, setQuantities] = useState({});

  const handleQuantityChange = (productId, quantity) => {
    setQuantities(prev => ({
      ...prev,
      [productId]: quantity
    }));
  };

  const handleAddToCart = (product) => {
    const quantity = quantities[product.id] || 1;
    const existingItem = cartItems.find(item => item.id === product.id);
    
    if (existingItem) {
      setCartItems(cartItems.map(item => 
        item.id === product.id 
          ? { ...item, quantity: item.quantity + quantity }
          : item
      ));
    } else {
      setCartItems([...cartItems, {
        id: product.id,
        name: product.name,
        unitPrice: product.price,
        quantity: quantity
      }]);
    }
    
    alert(`Added ${quantity} kg of ${product.name} to cart!`);
  };

  return (
    <div className="marketplace-container">
      <div className="marketplace-grid">
        {products.map(product => (
          <div key={product.id} className="marketplace-card">
            <div className="product-image-market">
              <img src={product.image} alt={product.name} />
            </div>
            
            <div className="product-info-market">
              <h3 className="product-name-market">{product.name}</h3>
              <p className="product-price-market">PRICE:- {product.price} Rs/kg</p>
              
              <div className="quantity-section">
                <button className="quantity-btn">Quantity</button>
                <input 
                  type="number" 
                  min="1" 
                  defaultValue="1"
                  className="quantity-input"
                  onChange={(e) => handleQuantityChange(product.id, e.target.value)}
                />
              </div>
              
              <button 
                className="add-to-cart-btn"
                onClick={() => handleAddToCart(product)}
              >
                Add to cart 🛒
              </button>
            </div>
            
            <div className="farmer-info">
              <span className="farmer-icon">👤</span>
              <span className="farmer-name">{product.farmer}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Marketplace;