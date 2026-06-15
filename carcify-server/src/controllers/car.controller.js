const carService = require('../services/car.service');

const getAllCars = async (req, res, next) => {
  try {
    const cars = await carService.getAllCars(req.query);
    res.json(cars);
  } catch (err) {
    next(err);
  }
};

const getCarById = async (req, res, next) => {
  try {
    const car = await carService.getCarById(req.params.id);
    res.json(car);
  } catch (err) {
    next(err);
  }
};

const createCar = async (req, res, next) => {
  try {
    const car = await carService.createCar(req.body);
    res.status(201).json(car);
  } catch (err) {
    next(err);
  }
};

const updateCar = async (req, res, next) => {
  try {
    const car = await carService.updateCar(req.params.id, req.body);
    res.json(car);
  } catch (err) {
    next(err);
  }
};

const deleteCar = async (req, res, next) => {
  try {
    await carService.deleteCar(req.params.id);
    res.json({ message: 'Car deleted successfully' });
  } catch (err) {
    next(err);
  }
};

module.exports = { getAllCars, getCarById, createCar, updateCar, deleteCar };
