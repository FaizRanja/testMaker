const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');
const prisma = require('./config/prisma');

// Load environment variables
dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

const morgan = require('morgan');
app.use(morgan('dev'));

// 2. Middleware: CORS (allow all origins) and JSON parsing
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}));

app.use(express.json());

// 3. Serve static files from public/uploads/ at /uploads route
app.use('/uploads', express.static('public/uploads'));


// 4. Mount specific router files
app.use('/api/auth', require('./routes/auth'));
app.use('/api/subscriptions', require('./routes/subscriptions'));
app.use('/api/upload', require('./routes/upload'));
app.use('/api/questions', require('./routes/questions'));
app.use('/api/papers', require('./routes/papers'));
app.use('/api/admin', require('./routes/admin'));
app.use('/api/extract', require('./routes/extract'));




// 5. Basic error handling middleware
app.use((err, req, res, next) => {
  console.error('Global Error Handler:', err);

  const status = err.status || 500;
  const message = err.message || 'Internal Server Error';

  res.status(status).json({
    success: false,
    message: message,
    // Provide error details only in development environment
    error: process.env.NODE_ENV === 'production' ? {} : err
  });
});

// Start Server
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
