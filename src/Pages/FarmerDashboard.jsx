import React, { useState } from 'react'

const FarmerDashboard = () => {
  const [products, setProducts] = useState([])
  const [newProduct, setNewProduct] = useState({
    name: '',
    price: '',
    description: '',
    image: null,
    imageFile: null
  })

  const handleInputChange = (e) => {
    setNewProduct({
      ...newProduct,
      [e.target.name]: e.target.value
    })
  }

  const handleImageChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        setNewProduct({
          ...newProduct,
          image: e.target.result,
          imageFile: file
        })
      }
      reader.readAsDataURL(file)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (newProduct.name && newProduct.price && newProduct.image) {
      const formData = new FormData()
      formData.append('name', newProduct.name)
      formData.append('price', newProduct.price)
      formData.append('description', newProduct.description)
      formData.append('farmer', localStorage.getItem('userEmail') || 'Anonymous')
      
      if (newProduct.imageFile) {
        formData.append('image', newProduct.imageFile)
      }
      
      try {
        const response = await fetch('http://localhost:5000/api/products', {
          method: 'POST',
          body: formData
        })
        
        if (response.ok) {
          const result = await response.json()
          setProducts(prev => [...prev, result.product])
          setNewProduct({ name: '', price: '', description: '', image: null, imageFile: null })
          alert('Product uploaded successfully!')
        }
      } catch (error) {
        alert('Error uploading product')
      }
    }
  }

  React.useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/products')
        if (response.ok) {
          const allProducts = await response.json()
          const userEmail = localStorage.getItem('userEmail')
          setProducts(allProducts.filter(p => p.farmer === userEmail))
        }
      } catch (error) {
        console.error('Error fetching products:', error)
      }
    }
    
    fetchProducts()
  }, [])

  return (
    <div className="farmer-dashboard">
      <h2>Farmer Dashboard</h2>
      
      <div className="upload-section">
        <h3>Upload New Product</h3>
        <form onSubmit={handleSubmit} className="upload-form">
          <input
            type="text"
            name="name"
            placeholder="Product Name"
            value={newProduct.name}
            onChange={handleInputChange}
            required
          />
          <input
            type="number"
            name="price"
            placeholder="Price per kg"
            value={newProduct.price}
            onChange={handleInputChange}
            required
          />
          <textarea
            name="description"
            placeholder="Description"
            value={newProduct.description}
            onChange={handleInputChange}
            rows="3"
          ></textarea>
          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            required
          />
          {newProduct.image && (
            <img src={newProduct.image} alt="Preview" className="image-preview" />
          )}
          <button type="submit">Upload Product</button>
        </form>
      </div>

      <div className="my-products">
        <h3>My Products</h3>
        <div className="products-grid">
          {products.map(product => (
            <div key={product.id} className="product-card">
              <img src={product.image} alt={product.name} />
              <h4>{product.name}</h4>
              <p>₹{product.price}/kg</p>
              <p>{product.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default FarmerDashboard