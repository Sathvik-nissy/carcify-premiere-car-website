const Inventory = require('../models/Inventory.model');

const getByCarId = async (carId) =>
  Inventory.find({ carId }).populate('showroomId');

const getByShowroomId = async (showroomId) =>
  Inventory.find({ showroomId }).populate('carId');

const createInventory = async (data) => Inventory.create(data);

const updateInventory = async (id, data) => {
  const inv = await Inventory.findByIdAndUpdate(id, data, { new: true, runValidators: true });
  if (!inv) {
    const err = new Error('Inventory record not found');
    err.status = 404;
    throw err;
  }
  return inv;
};

const deleteInventory = async (id) => {
  const inv = await Inventory.findByIdAndDelete(id);
  if (!inv) {
    const err = new Error('Inventory record not found');
    err.status = 404;
    throw err;
  }
};

module.exports = { getByCarId, getByShowroomId, createInventory, updateInventory, deleteInventory };
