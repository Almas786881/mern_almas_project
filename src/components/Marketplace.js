import React, { useState, useEffect } from 'react';
import './Marketplace.css';

function Marketplace({ cartItems, setCartItems }) {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const loadProducts = () => {
      const storedProducts = JSON.parse(localStorage.getItem('products') || '[]');
      const defaultProducts = [
        {
          id: 1,
          name: 'Ramlal Potato',
          price: 12,
          farmer: 'Almas',
          image: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=300&h=200&fit=crop'
        },
        {
          id: 2,
          name: 'Ramlal Tomato',
          price: 5,
          farmer: 'Almas',
          image: 'https://images.unsplash.com/photo-1546470427-e5d491d9b756?w=300&h=200&fit=crop'
        },
        {
          id: 3,
          name: 'Ansh Carrot',
          price: 56,
          farmer: 'Almas',
          image: 'https://images.unsplash.com/photo-1445282768818-728615cc910a?w=300&h=200&fit=crop'
        },
        {
          id: 4,
          name: 'Sweet Corn',
          price: 25,
          farmer: 'Almas',
          image: 'https://images.unsplash.com/photo-1551754655-cd27e38d2076?w=300&h=200&fit=crop'
        },
        {
          id: 5,
          name: 'Fresh Grapes',
          price: 80,
          farmer: 'Almas',
          image: 'https://images.unsplash.com/photo-1537640538966-79f369143f8f?w=300&h=200&fit=crop'
        },
        {
          id: 6,
          name: 'Red Apples',
          price: 120,
          farmer: 'Almas',
          image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=300&h=200&fit=crop'
        }
      ];
      setProducts([...defaultProducts, ...storedProducts]);
    };

    loadProducts();
    
    const handleStorageChange = () => {
      loadProducts();
    };
    
    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('productsUpdated', handleStorageChange);
    
    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('productsUpdated', handleStorageChange);
    };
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