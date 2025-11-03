const express = require('express');
const morgan = require('morgan'); // 🧩 Import morgan
const app = express();

// Middleware untuk mencatat request (logging)
app.use(morgan('dev')); // tampilkan log di terminal

// Middleware untuk parsing JSON
app.use(express.json());

// Route dasar (root endpoint)
app.get('/', (req, res) => {
  res.json({ message: 'API Ready 🚀' });
});

// ✅ Route sederhana untuk health check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    time: new Date().toISOString(),
  });
});

// Import routes produk
const productRoutes = require('./routes/products.routes');

// Gunakan routes produk di endpoint /api/products
app.use('/api/products', productRoutes);

// 🧩 Import dan gunakan middleware error handler (harus di bawah routes)
const errorHandler = require('./middlewares/errorHandler');
app.use(errorHandler);

// Jalankan server di port 3000
app.listen(3000, () => console.log('Server running on port 3000'));
