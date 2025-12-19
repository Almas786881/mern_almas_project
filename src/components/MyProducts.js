import React, { useState, useEffect } from 'react';
import './MyProducts.css';
import apiService from '../services/api';

function MyProducts() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await apiService.getProducts();
        setProducts(data);
      } catch (error) {
        console.error('Error fetching products:', error);
      }
    };
    fetchProducts();
  }, []);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newProduct, setNewProduct] = useState({ 
    title: '', 
    stock: '', 
    category: '', 
    type: '', 
    expiry: '', 
    image: null, 
    mrp: '', 
    description: '', 
    keywords: '', 
    delivery: 'Yes' 
  });

  const handleAddProduct = async () => {
    if (newProduct.title && newProduct.mrp && newProduct.image) {
      try {
        const productData = {
          title: newProduct.title,
          price: newProduct.mrp,
          stock: newProduct.stock,
          category: newProduct.category,
          type: newProduct.type,
          expiry: newProduct.expiry,
          description: newProduct.description,
          keywords: newProduct.keywords,
          delivery: newProduct.delivery,
          image: newProduct.image
        };
        
        const product = await apiService.addProduct(productData);
        setProducts([...products, product]);
        setNewProduct({ title: '', stock: '', category: '', type: '', expiry: '', image: null, mrp: '', description: '', keywords: '', delivery: 'Yes' });
        setShowAddForm(false);
        alert('Product added successfully!');
      } catch (error) {
        alert('Error adding product: ' + error.message);
      }
    }
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setNewProduct({ ...newProduct, image: file });
    }
  };

  return (
    <div className="my-products-container">
      <div className="products-header">
        <h1>All Products</h1>
        <button className="add-product-btn" onClick={() => setShowAddForm(true)}>Add New Product ➕</button>
      </div>
      
      {showAddForm && (
        <div className="add-form-overlay">
          <div className="add-form">
            <h3>Insert your New Product ✏️</h3>
            
            <div className="form-row">
              <label>Product Title:</label>
              <input type="text" placeholder="Enter Product title" value={newProduct.title} onChange={(e) => setNewProduct({ ...newProduct, title: e.target.value })} />
            </div>
            
            <div className="form-row">
              <label>Product Stock (In kg):</label>
              <input type="number" placeholder="Enter Product Stock" value={newProduct.stock} onChange={(e) => setNewProduct({ ...newProduct, stock: e.target.value })} />
            </div>
            
            <div className="form-row">
              <label>Product Categories:</label>
              <select value={newProduct.category} onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}>
                <option value="">Select a Category</option>
                <option value="Vegetables">Vegetables</option>
                <option value="Fruits">Fruits</option>
                <option value="Grains">Grains</option>
                <option value="Dairy">Dairy</option>
              </select>
            </div>
            
            <div className="form-row">
              <label>Product type:</label>
              <input type="text" placeholder="Example: potato" value={newProduct.type} onChange={(e) => setNewProduct({ ...newProduct, type: e.target.value })} />
            </div>
            
            <div className="form-row">
              <label>Product Expiry:</label>
              <input type="date" value={newProduct.expiry} onChange={(e) => setNewProduct({ ...newProduct, expiry: e.target.value })} />
            </div>
            
            <div className="form-row">
              <label>Product Image:</label>
              <input type="file" accept="image/*" onChange={handleImageUpload} />
            </div>
            
            <div className="form-row">
              <label>Product MRP (Per kg):</label>
              <input type="number" placeholder="Enter Product price" value={newProduct.mrp} onChange={(e) => setNewProduct({ ...newProduct, mrp: e.target.value })} />
            </div>
            
            <div className="form-row">
              <label>Product Description:</label>
              <textarea placeholder="Enter product description" value={newProduct.description} onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}></textarea>
            </div>
            
            <div className="form-row">
              <label>Product Keywords:</label>
              <input type="text" placeholder="Example: best potatos" value={newProduct.keywords} onChange={(e) => setNewProduct({ ...newProduct, keywords: e.target.value })} />
            </div>
            
            <div className="form-row">
              <label>Delivery:</label>
              <div className="radio-group">
                <label><input type="radio" name="delivery" value="Yes" checked={newProduct.delivery === 'Yes'} onChange={(e) => setNewProduct({ ...newProduct, delivery: e.target.value })} /> Yes</label>
                <label><input type="radio" name="delivery" value="No" checked={newProduct.delivery === 'No'} onChange={(e) => setNewProduct({ ...newProduct, delivery: e.target.value })} /> No</label>
              </div>
            </div>
            
            <div className="form-buttons">
              <button onClick={handleAddProduct} className="insert-btn">INSERT</button>
            </div>
          </div>
        </div>
      )}
      
      <div className="products-grid">
        {products.map(product => (
          <div key={product.id} className="product-card">
            <div className="product-image">
              <img src={product.image} alt={product.name} />
            </div>
            <h3 className="product-name">{product.title}</h3>
            <div className="product-details">
              <p><strong>Price:</strong> Rs {product.mrp}/kg</p>
              <p><strong>Stock:</strong> {product.stock} kg</p>
              <p><strong>Category:</strong> {product.category}</p>
              <p><strong>Type:</strong> {product.type}</p>
              <p><strong>Expiry:</strong> {product.expiry}</p>
              <p><strong>Delivery:</strong> {product.delivery}</p>
              <p><strong>Desc:</strong> {product.description ? product.description.substring(0, 20) + '...' : 'No description'}</p>
              <p><strong>Tags:</strong> {product.keywords ? product.keywords.substring(0, 15) + '...' : 'No tags'}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MyProducts;