const express = require('express');
const router = express.Router();
const adminMiddleware = require('../middleware/admin.middleware');
const {
  getByCarId,
  getByShowroomId,
  createInventory,
  updateInventory,
  deleteInventory,
} = require('../controllers/inventory.controller');

router.get('/car/:carId', getByCarId);
router.get('/showroom/:showroomId', getByShowroomId);
router.post('/', adminMiddleware, createInventory);
router.put('/:id', adminMiddleware, updateInventory);
router.delete('/:id', adminMiddleware, deleteInventory);

module.exports = router;
