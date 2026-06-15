const express = require('express');
const router = express.Router();
const adminMiddleware = require('../middleware/admin.middleware');
const { getAllCars, getCarById, createCar, updateCar, deleteCar } = require('../controllers/car.controller');

router.get('/', getAllCars);
router.get('/:id', getCarById);
router.post('/', adminMiddleware, createCar);
router.put('/:id', adminMiddleware, updateCar);
router.delete('/:id', adminMiddleware, deleteCar);

module.exports = router;
