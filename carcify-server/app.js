/**
 * app.js — Express application setup for Carcify API.
 * Registers CORS, logging, JSON parsing, all route handlers, and the global error middleware.
 * Middleware order is critical: error handler must always be registered last.
 */

const express = require('express');
const cors = require('cors');
const morgan = require('morgan');

const authMiddleware = require('./src/middleware/auth.middleware');
const errorMiddleware = require('./src/middleware/error.middleware');

const authRoutes = require('./src/routes/auth.routes');
const carRoutes = require('./src/routes/car.routes');
const showroomRoutes = require('./src/routes/showroom.routes');
const inventoryRoutes = require('./src/routes/inventory.routes');
const favoriteRoutes = require('./src/routes/favorite.routes');
const customizationRoutes = require('./src/routes/customization.routes');
const rentalRoutes = require('./src/routes/rental.routes');

const app = express();

// Middleware
app.use(cors({ origin: ['http://localhost:5173', 'http://localhost:5174'], credentials: true }));
app.use(morgan('dev'));
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/cars', authMiddleware, carRoutes);
app.use('/api/showrooms', authMiddleware, showroomRoutes);
app.use('/api/inventory', authMiddleware, inventoryRoutes);
app.use('/api/favorites', authMiddleware, favoriteRoutes);
app.use('/api/customizations', authMiddleware, customizationRoutes);
app.use('/api/rentals', authMiddleware, rentalRoutes);

// Health check
app.get('/api/health', (_req, res) => res.json({ status: 'Carcify API running' }));

// Error handler — must be last
app.use(errorMiddleware);

module.exports = app;
