/**
 * Rental.model.js — Mongoose schema for car rental bookings.
 * Stores the customer, car, showroom, dates, pricing, and approval status.
 * Used by rental routes to create and track rental requests.
 */

const mongoose = require('mongoose');

const rentalSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  carId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Car',
    required: true,
  },
  showroomId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Showroom',
    required: true,
  },
  startDate: {
    type: Date,
    required: [true, 'Start date is required'],
  },
  endDate: {
    type: Date,
    required: [true, 'End date is required'],
  },
  // Daily rate at time of booking (denormalized — preserves quoted price)
  dailyRate: {
    type: Number,
    required: true,
  },
  totalDays: {
    type: Number,
    required: true,
  },
  totalPrice: {
    type: Number,
    required: true,
  },
  status: {
    type: String,
    enum: ['pending', 'confirmed', 'active', 'completed', 'cancelled'],
    default: 'pending',
  },
  notes: {
    type: String,
    maxlength: 1000,
    default: '',
  },
  driverLicenseNo: {
    type: String,
    required: [true, 'Driver license number is required'],
    trim: true,
  },
}, { timestamps: true });

// Compound index for efficient per-user and per-car queries
rentalSchema.index({ userId: 1, status: 1 });
rentalSchema.index({ carId: 1, startDate: 1, endDate: 1 });

module.exports = mongoose.model('Rental', rentalSchema);
