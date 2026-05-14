const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const dns = require('dns');

// Use public DNS servers to resolve MongoDB Atlas SRV records
dns.setServers(['1.1.1.1', '8.8.8.8', '8.8.4.4']);

dotenv.config();

const authRoutes = require('./routes/authRoutes');
const filmRoutes = require('./routes/filmRoutes');

const app = express();

app.use(cors({ origin: process.env.FRONTEND_URL || '*', credentials: true }));
app.use(express.json());
app.use('/uploads', express.static(require('path').join(__dirname, 'uploads')));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/films', filmRoutes);

app.get('/', (req, res) => res.send('Supreme Talkies API Running'));

// Connect DB & start server
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB connected');
    app.listen(process.env.PORT || 5000, () =>
      console.log(`Server running on port ${process.env.PORT}`)
    );
  })
  .catch((err) => console.error(err));
