const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 5000;
let dbConnected = false;
let mockMode = false;

// Middleware
app.use(cors());
app.use(express.json());

// Database connection
const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/golden-crop';

// Try to connect to MongoDB, but continue with mock data if unavailable
mongoose.connect(uri, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}).then(() => {
  dbConnected = true;
  console.log('MongoDB database connection established successfully');
}).catch((error) => {
  dbConnected = false;
  mockMode = true;
  console.log('MongoDB connection failed, using mock data mode:', error.message);
  console.log('Server will continue with in-memory data');
});

// Import routes
const procurementRouter = require('./routes/procurement');
const salesRouter = require('./routes/sales');
const stockRouter = require('./routes/stock');

// Use routes
app.use('/api/procurement', procurementRouter);
app.use('/api/sales', salesRouter);
app.use('/api/stock', stockRouter);

// Routes
app.get('/', (req, res) => {
  res.send('Golden Crop Distributors Ltd. API');
});

// Health check route
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    port,
    dbConnected,
    mockMode,
    timestamp: new Date().toISOString(),
  });
});

app.listen(port, () => {
  console.log(`Server is running on port: ${port}`);
});