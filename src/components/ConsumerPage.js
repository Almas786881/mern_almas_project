import React, { useState, useEffect } from 'react';
import './ConsumerPage.css';

function ConsumerPage() {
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

  return (
    <div className="consumer-page">
      <div className="category-filters">
        <button className="filter-btn">Fruits ▼</button>
        <button className="filter-btn">Vegetables ▼</button>
        <button className="filter-btn">Crops ▼</button>
      </div>

      <div className="hero-banner-consumer">
        <div className="hero-content-consumer">
          <h1>WELCOME TO<br />AGROCRAFT</h1>
        </div>
        <div className="hero-image-consumer">
          <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 400'%3E%3Crect fill='%23f8f9fa' width='800' height='400'/%3E%3Ccircle cx='200' cy='150' r='40' fill='%23ff6b6b'/%3E%3Ccircle cx='300' cy='120' r='35' fill='%23ffd700'/%3E%3Ccircle cx='400' cy='140' r='30' fill='%23ff4757'/%3E%3Ccircle cx='500' cy='160' r='45' fill='%23a8e6cf'/%3E%3Ccircle cx='600' cy='130' r='38' fill='%23ff6b9d'/%3E%3Ccircle cx='250' cy='220' r='25' fill='%234834d4'/%3E%3Ccircle cx='350' cy='200' r='28' fill='%23ff9ff3'/%3E%3Ccircle cx='450' cy='210' r='32' fill='%23ffbe76'/%3E%3Ccircle cx='550' cy='190' r='30' fill='%2388d8a3'/%3E%3C/svg%3E" alt="Fresh Fruits" />
        </div>
      </div>

      <div className="products-section">
        <h2>Fresh Products</h2>
        <div className="fruits-grid">
          {products.map(product => (
            <div key={product.id} className="fruit-card">
              <img src={product.image} alt={product.name} />
              <h3>{product.name}</h3>
              {product.price && <p>₹{product.price}/kg</p>}
              <p>By: {product.farmer || 'Unknown Farmer'}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ConsumerPage;