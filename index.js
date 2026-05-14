const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const videoRoutes = require('./routes/videoRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use('/videos', express.static(path.join(__dirname, 'vidoes')));
app.use('/hls', express.static(path.join(__dirname, 'hls')));


// Routes
app.use('/api', videoRoutes);

// Health check
app.get('/', (req, res) => {
  res.send('Video Carousel API is running...');
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
