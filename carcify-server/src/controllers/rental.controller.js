/**
 * rental.controller.js — Express request handlers for rental endpoints.
 * Extracts validated input from req.body/params, calls rental.service,
 * and sends JSON responses with appropriate HTTP status codes.
 */

const rentalService = require('../services/rental.service');

const createRental = async (req, res, next) => {
  try {
    const rental = await rentalService.createRental({
      userId: req.user.id,
      ...req.body,
    });
    res.status(201).json(rental);
  } catch (err) {
    next(err);
  }
};

const getMyRentals = async (req, res, next) => {
  try {
    const rentals = await rentalService.getMyRentals(req.user.id);
    res.json(rentals);
  } catch (err) {
    next(err);
  }
};

const getAllRentals = async (req, res, next) => {
  try {
    const rentals = await rentalService.getAllRentals();
    res.json(rentals);
  } catch (err) {
    next(err);
  }
};

const updateStatus = async (req, res, next) => {
  try {
    const rental = await rentalService.updateStatus(req.params.id, req.body.status);
    res.json(rental);
  } catch (err) {
    next(err);
  }
};

module.exports = { createRental, getMyRentals, getAllRentals, updateStatus };
