import React from 'react'

const Home = () => {
  const products = [
    {
      id: 1,
      name: 'Fresh Tomatoes',
      price: '$3.99/kg',
      description: 'Organic, locally grown tomatoes'
    },
    {
      id: 2,
      name: 'Green Lettuce',
      price: '$2.49/head',
      description: 'Crisp and fresh lettuce'
    },
    {
      id: 3,
      name: 'Carrots',
      price: '$1.99/kg',
      description: 'Sweet and crunchy carrots'
    },
    {
      id: 4,
      name: 'Bell Peppers',
      price: '$4.99/kg',
      description: 'Colorful bell peppers'
    }
  ]

  return (
    <div className="home-container">
      <div className="hero-section">
        <h1>Welcome to AgroDirect</h1>
        <p>Your trusted source for fresh, organic agricultural products</p>
        <p>Direct from farm to your table</p>
      </div>
      
      <h2>Featured Products</h2>
      <div className="products-grid">
        {products.map(product => (
          <div key={product.id} className="product-card">
            <h3>{product.name}</h3>
            <p className="price">{product.price}</p>
            <p>{product.description}</p>
            <button className="add-to-cart-btn">Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Home