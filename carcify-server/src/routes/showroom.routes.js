const express = require('express');
const router = express.Router();
const { getAllShowrooms, getShowroomById } = require('../controllers/showroom.controller');

router.get('/', getAllShowrooms);
router.get('/:id', getShowroomById);

module.exports = router;
