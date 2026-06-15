const Car = require('../models/Car.model');

const getAllCars = async (query) => {
  const filter = {};
  if (query.brand) filter.brand = query.brand;
  if (query.fuelType) filter.fuelType = query.fuelType;
  if (query.transmission) filter.transmission = query.transmission;
  if (query.priceMin || query.priceMax) {
    filter.price = {};
    if (query.priceMin) filter.price.$gte = Number(query.priceMin);
    if (query.priceMax) filter.price.$lte = Number(query.priceMax);
  }
  if (query.search) {
    filter.$or = [
      { brand: { $regex: query.search, $options: 'i' } },
      { model: { $regex: query.search, $options: 'i' } },
    ];
  }
  return Car.find(filter).sort({ createdAt: -1 });
};

const getCarById = async (id) => {
  const car = await Car.findById(id);
  if (!car) {
    const err = new Error('Car not found');
    err.status = 404;
    throw err;
  }
  return car;
};

const createCar = async (data) => Car.create(data);

const updateCar = async (id, data) => {
  const car = await Car.findByIdAndUpdate(id, data, { new: true, runValidators: true });
  if (!car) {
    const err = new Error('Car not found');
    err.status = 404;
    throw err;
  }
  return car;
};

const deleteCar = async (id) => {
  const car = await Car.findByIdAndDelete(id);
  if (!car) {
    const err = new Error('Car not found');
    err.status = 404;
    throw err;
  }
};

module.exports = { getAllCars, getCarById, createCar, updateCar, deleteCar };
