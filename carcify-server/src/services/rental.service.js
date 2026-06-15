/**
 * rental.service.js — Business logic for car rental operations.
 * Handles creating rentals, fetching user history, and admin status updates.
 * Calculates pricing (dailyRate × totalDays) and validates date ranges.
 */

const Rental = require('../models/Rental.model');
const Car = require('../models/Car.model');
const Showroom = require('../models/Showroom.model');

// Daily rate = 0.15% of car price (configurable)
const getDailyRate = (carPrice) => Math.round(carPrice * 0.0015);

const createRental = async ({ userId, carId, showroomId, startDate, endDate, notes, driverLicenseNo }) => {
  const car = await Car.findById(carId);
  if (!car) throw Object.assign(new Error('Car not found'), { statusCode: 404 });

  const showroom = await Showroom.findById(showroomId);
  if (!showroom) throw Object.assign(new Error('Showroom not found'), { statusCode: 404 });

  const start = new Date(startDate);
  const end = new Date(endDate);
  if (start >= end) throw Object.assign(new Error('End date must be after start date'), { statusCode: 400 });
  if (start < new Date()) throw Object.assign(new Error('Start date cannot be in the past'), { statusCode: 400 });

  const totalDays = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
  const dailyRate = getDailyRate(car.price);
  const totalPrice = dailyRate * totalDays;

  const rental = await Rental.create({
    userId, carId, showroomId, startDate: start, endDate: end,
    dailyRate, totalDays, totalPrice, notes, driverLicenseNo,
  });

  return Rental.findById(rental._id)
    .populate('carId', 'brand model year images price')
    .populate('showroomId', 'name city state');
};

const getMyRentals = async (userId) => {
  return Rental.find({ userId })
    .populate('carId', 'brand model year images price')
    .populate('showroomId', 'name city state')
    .sort({ createdAt: -1 });
};

const getAllRentals = async () => {
  return Rental.find()
    .populate('userId', 'name email')
    .populate('carId', 'brand model year images')
    .populate('showroomId', 'name city')
    .sort({ createdAt: -1 });
};

const updateStatus = async (rentalId, status) => {
  const rental = await Rental.findByIdAndUpdate(
    rentalId,
    { status },
    { new: true, runValidators: true }
  );
  if (!rental) throw Object.assign(new Error('Rental not found'), { statusCode: 404 });
  return rental;
};

module.exports = { createRental, getMyRentals, getAllRentals, updateStatus, getDailyRate };
