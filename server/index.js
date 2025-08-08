const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();
const path = require('path');

const jobRoutes = require('./routes/jobs');
const applyRoutes = require('./routes/applications');
const adminRoutes = require('./routes/admin');

const app = express();
app.use(cors());
app.use(express.json());

// serve uploaded files
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// routes
app.use('/jobs', jobRoutes);
app.use('/apply', applyRoutes);
app.use('/admin', adminRoutes);

// connect
const PORT = process.env.PORT || 5000;
mongoose.connect(process.env.MONGO_URI)
  .then(() => app.listen(PORT, () => console.log(`Server running on port ${PORT}`)))
  .catch(err => console.error('Mongo connection error:', err));
