const express = require('express');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const mongoose = require('mongoose');

const app = express();
const PORT = 5001;

// MongoDB connection with better error handling
mongoose.connect('mongodb://localhost:27017/agrodirect')
  .then(() => {
    console.log('✅ Connected to MongoDB successfully');
    console.log('Database: agrodirect');
  })
  .catch(err => {
    console.error('❌ MongoDB connection error:', err.message);
    console.log('Make sure MongoDB is running on localhost:27017');
    process.exit(1);
  });

// Monitor connection events
mongoose.connection.on('connected', () => {
  console.log('Mongoose connected to MongoDB');
});

mongoose.connection.on('error', (err) => {
  console.error('Mongoose connection error:', err);
});

mongoose.connection.on('disconnected', () => {
  console.log('Mongoose disconnected');
});

// Product Schema
const productSchema = new mongoose.Schema({
  title: String,
  name: String,
  price: Number,
  mrp: Number,
  description: String,
  farmer: String,
  stock: Number,
  category: String,
  type: String,
  expiry: String,
  keywords: String,
  delivery: String,
  image: String
}, { timestamps: true });

const Product = mongoose.model('Product', productSchema);

// Order Schema
const orderSchema = new mongoose.Schema({
  items: [{
    productId: String,
    name: String,
    quantity: Number,
    unitPrice: Number
  }],
  totalAmount: Number,
  customerEmail: String,
  customerName: String,
  customerPhone: String,
  deliveryAddress: String,
  status: { type: String, default: 'pending' }
}, { timestamps: true });

const Order = mongoose.model('Order', orderSchema);

app.use(cors());
app.use(express.json());
app.use('/uploads', express.static('uploads'));

// Log all requests
app.use((req, res, next) => {
  console.log(`${req.method} ${req.path}`);
  next();
});

// Create uploads directory if it doesn't exist
if (!fs.existsSync('uploads')) {
  fs.mkdirSync('uploads');
}

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname);
  }
});

const upload = multer({ storage: storage });

// Initialize with sample data
const initializeData = async () => {
  try {
    const count = await Product.countDocuments();
    console.log(`📊 Current products in database: ${count}`);
    
    if (count === 0) {
      console.log('🌱 Initializing database with sample products...');
      const sampleProducts = [
        {
          name: 'Fresh Potato',
          title: 'Fresh Potato',
          price: 12,
          mrp: 12,
          farmer: 'Almas',
          image: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=300&h=200&fit=crop',
          description: 'Fresh organic potatoes',
          stock: 100,
          category: 'Vegetables',
          type: 'Organic',
          expiry: '2024-02-15'
        },
        {
          name: 'Fresh Tomato',
          title: 'Fresh Tomato',
          price: 5,
          mrp: 5,
          farmer: 'Almas',
          image: 'https://images.unsplash.com/photo-1546470427-e5d491d9b756?w=300&h=200&fit=crop',
          description: 'Fresh red tomatoes',
          stock: 50,
          category: 'Vegetables',
          type: 'Organic',
          expiry: '2024-01-20'
        }
      ];
      
      await Product.insertMany(sampleProducts);
      console.log('✅ Sample products added successfully');
    } else {
      console.log('✅ Database already has products');
    }
  } catch (error) {
    console.error('❌ Error initializing data:', error.message);
  }
};

// Wait for MongoDB connection before initializing data
mongoose.connection.once('open', () => {
  initializeData();
});

// Routes
app.get('/', (req, res) => {
  res.json({ message: 'Agro Direct Backend API is running!' });
});

// Auth endpoints
app.post('/api/auth/login', (req, res) => {
  const { email, password, userType } = req.body;
  // Simple mock authentication
  const user = { id: 1, email, userType, name: 'User' };
  const token = 'mock-token-' + Date.now();
  res.json({ user, token });
});

app.post('/api/auth/register', (req, res) => {
  const { name, email, password, userType } = req.body;
  const user = { id: Date.now(), name, email, userType };
  const token = 'mock-token-' + Date.now();
  res.json({ user, token });
});

app.get('/api/products', async (req, res) => {
  try {
    console.log('📋 Fetching all products from database...');
    const products = await Product.find();
    console.log(`✅ Found ${products.length} products`);
    res.json(products);
  } catch (error) {
    console.error('❌ Error fetching products:', error.message);
    res.status(500).json({ error: error.message });
  }
});

// Order endpoints
app.post('/api/orders', async (req, res) => {
  try {
    console.log('🛒 Creating new order with data:', req.body);
    const { items, totalAmount, customerEmail, customerName, customerPhone, deliveryAddress } = req.body;
    const orderData = {
      items,
      totalAmount,
      customerEmail,
      customerName: customerName || 'Guest User',
      customerPhone: customerPhone || 'Not provided',
      deliveryAddress: deliveryAddress || 'Not provided',
      status: 'confirmed'
    };
    
    console.log('💾 Saving order to MongoDB:', orderData);
    const newOrder = new Order(orderData);
    const savedOrder = await newOrder.save();
    console.log('✅ Order saved successfully with ID:', savedOrder._id);
    res.json(savedOrder);
  } catch (error) {
    console.error('❌ Error saving order:', error.message);
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/orders/my-orders', async (req, res) => {
  try {
    const orders = await Order.find();
    res.json(orders);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/orders/farmer-transactions', async (req, res) => {
  try {
    const orders = await Order.find();
    res.json(orders);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Debug route to see products with formatting
app.get('/debug/products', async (req, res) => {
  try {
    const products = await Product.find();
    res.send(`<pre>${JSON.stringify(products, null, 2)}</pre>`);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/products', upload.single('image'), async (req, res) => {
  try {
    console.log('📦 Creating new product with data:', req.body);
    const { title, price, description, farmer, stock, category, type, expiry, keywords, delivery } = req.body;
    
    const productData = {
      title: title || 'Unnamed Product',
      name: title || 'Unnamed Product',
      price: parseFloat(price) || 0,
      mrp: parseFloat(price) || 0,
      description: description || '',
      farmer: farmer || 'Unknown Farmer',
      stock: parseInt(stock) || 0,
      category: category || 'Vegetables',
      type: type || 'Fresh',
      expiry: expiry || new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      keywords: keywords || '',
      delivery: delivery || 'Yes',
      image: req.file ? `http://localhost:${PORT}/uploads/${req.file.filename}` : null
    };
    
    console.log('💾 Saving product to MongoDB:', productData);
    const newProduct = new Product(productData);
    const savedProduct = await newProduct.save();
    console.log('✅ Product saved successfully with ID:', savedProduct._id);
    res.json(savedProduct);
  } catch (error) {
    console.error('❌ Error saving product:', error.message);
    res.status(500).json({ error: error.message });
  }
});

// Clear orders route for testing
app.delete('/api/orders/clear', async (req, res) => {
  try {
    await Order.deleteMany({});
    res.json({ message: 'All orders cleared' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});