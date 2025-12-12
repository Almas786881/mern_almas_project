import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

const Marketplace = () => {
  const [products, setProducts] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedProduct, setSelectedProduct] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    const allProducts = JSON.parse(localStorage.getItem('products') || '[]')
    setProducts(allProducts)
  }, [])

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleOrder = (product) => {
    setSelectedProduct(product)
  }

  const placeOrder = () => {
    const order = {
      id: Date.now(),
      product: selectedProduct,
      buyer: localStorage.getItem('userEmail'),
      status: 'pending'
    }
    const existingOrders = JSON.parse(localStorage.getItem('orders') || '[]')
    localStorage.setItem('orders', JSON.stringify([...existingOrders, order]))
    alert('Order placed! Farmer will contact you soon.')
    setSelectedProduct(null)
  }

  const rateProduct = (productId, rating) => {
    const updatedProducts = products.map(p => 
      p.id === productId ? { ...p, rating: rating } : p
    )
    setProducts(updatedProducts)
    localStorage.setItem('products', JSON.stringify(updatedProducts))
    alert('Rating submitted!')
  }

  return (
    <div className="marketplace">
      <div className="marketplace-header">
        <h2>Marketplace</h2>
        <input
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
      </div>

      <div className="products-grid">
        {filteredProducts.map(product => (
          <div key={product.id} className="product-card">
            <img src={product.image} alt={product.name} />
            <h4>{product.name}</h4>
            <p>₹{product.price}/kg</p>
            <p>{product.description}</p>
            <p>Farmer: {product.farmer}</p>
            
            <div className="rating">
              {[1,2,3,4,5].map(star => (
                <span
                  key={star}
                  className={`star ${product.rating >= star ? 'filled' : ''}`}
                  onClick={() => rateProduct(product.id, star)}
                >
                  ★
                </span>
              ))}
            </div>
            
            <button onClick={() => handleOrder(product)} className="order-btn">
              Order Now
            </button>
          </div>
        ))}
      </div>

      {selectedProduct && (
        <div className="order-modal">
          <div className="modal-content">
            <h3>Confirm Order</h3>
            <p>Product: {selectedProduct.name}</p>
            <p>Price: ₹{selectedProduct.price}/kg</p>
            <p>Farmer: {selectedProduct.farmer}</p>
            <button onClick={placeOrder} className="confirm-btn">Confirm Order</button>
            <button onClick={() => setSelectedProduct(null)} className="cancel-btn">Cancel</button>
          </div>
        </div>
      )}
    </div>
  )
}

export default Marketplace