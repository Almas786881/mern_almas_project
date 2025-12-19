# Agro Direct

A full-stack web application connecting farmers directly with consumers.

## Features
- Farmer dashboard to add/manage products
- Consumer marketplace to browse and purchase
- Shopping cart and checkout system
- Order management and tracking

## Tech Stack
- **Frontend**: React.js
- **Backend**: Node.js, Express.js
- **Database**: MongoDB
- **File Upload**: Multer

## Setup Instructions

### Prerequisites
- Node.js installed
- MongoDB running on localhost:27017

### Backend Setup
```bash
cd backend
npm install
npm start
```
Backend runs on http://localhost:5001

### Frontend Setup
```bash
npm install
npm start
```
Frontend runs on http://localhost:3000

## API Endpoints
- `GET /api/products` - Get all products
- `POST /api/products` - Add new product
- `POST /api/orders` - Create order
- `GET /api/orders/my-orders` - Get user orders