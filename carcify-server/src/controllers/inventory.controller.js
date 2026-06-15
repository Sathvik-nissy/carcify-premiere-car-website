const inventoryService = require('../services/inventory.service');

const getByCarId = async (req, res, next) => {
  try {
    const records = await inventoryService.getByCarId(req.params.carId);
    res.json(records);
  } catch (err) {
    next(err);
  }
};

const getByShowroomId = async (req, res, next) => {
  try {
    const records = await inventoryService.getByShowroomId(req.params.showroomId);
    res.json(records);
  } catch (err) {
    next(err);
  }
};

const createInventory = async (req, res, next) => {
  try {
    const record = await inventoryService.createInventory(req.body);
    res.status(201).json(record);
  } catch (err) {
    next(err);
  }
};

const updateInventory = async (req, res, next) => {
  try {
    const record = await inventoryService.updateInventory(req.params.id, req.body);
    res.json(record);
  } catch (err) {
    next(err);
  }
};

const deleteInventory = async (req, res, next) => {
  try {
    await inventoryService.deleteInventory(req.params.id);
    res.json({ message: 'Inventory record deleted' });
  } catch (err) {
    next(err);
  }
};

module.exports = { getByCarId, getByShowroomId, createInventory, updateInventory, deleteInventory };
