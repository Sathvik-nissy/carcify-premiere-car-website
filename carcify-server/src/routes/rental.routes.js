/**
 * rental.routes.js — Express router for all /api/rentals endpoints.
 * Customers can create and view their rentals; admins can view all and update status.
 * All routes require JWT authentication (applied in app.js at router mount).
 */

const express = require('express');
const router = express.Router();
const adminMiddleware = require('../middleware/admin.middleware');
const { createRental, getMyRentals, getAllRentals, updateStatus } = require('../controllers/rental.controller');

// Customer routes
router.post('/', createRental);               // POST /api/rentals        — submit a rental
router.get('/my-rentals', getMyRentals);       // GET  /api/rentals/my-rentals — user's own rentals

// Admin routes
router.get('/', adminMiddleware, getAllRentals);                         // GET all rentals
router.put('/:id/status', adminMiddleware, updateStatus);               // Update rental status

module.exports = router;
