const express = require('express');
const cors = require('cors');
require('dotenv').config();

const attractionsRoutes = require('./routes/attractions');

const app = express();

// Middleware
app.use(cors()); // allow all origins
app.use(express.json());

// Routes
app.use('/attractions', attractionsRoutes);

// Health check
app.get('/', (req, res) => {
  res.json({ message: 'Attraction API running' });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'Internal Server Error' });
});

// Start server (only dev)
if (process.env.NODE_ENV !== 'production') {
  const PORT = process.env.PORT || 3333;
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

// Export for Vercel
module.exports = app;