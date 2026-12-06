require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();

// Allow cross-origin requests from the React dev server (port 5173)
app.use(cors({
  origin: ['http://localhost:5173', 'http://127.0.0.1:5500'],
}));

// Parse JSON and URL-encoded request bodies
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve uploaded complaint photos statically at /uploads/<filename>
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

const { errorHandler } = require('./middleware/errorHandler');

// Health check endpoint
app.get('/api', (req, res) => {
  res.json({ message: 'Fixora backend is running' });
});

// Mount feature route modules
app.use('/api/auth', require('./features/auth/auth.routes'));
app.use('/api/complaints', require('./features/complaints/complaints.routes'));
app.use('/api/staff', require('./features/staff/staff.routes'));
app.use('/api/reports', require('./features/reports/reports.routes'));
app.use('/api/contact', require('./features/contact/contact.routes'));

// Centralized error handler (must be last middleware)
app.use(errorHandler);

module.exports = app;
