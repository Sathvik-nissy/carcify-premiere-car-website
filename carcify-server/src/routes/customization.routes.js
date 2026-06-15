const express = require('express');
const router = express.Router();
const adminMiddleware = require('../middleware/admin.middleware');
const {
  getOptions,
  checkAvailability,
  getMyRequests,
  submitRequest,
  updateRequestStatus,
} = require('../controllers/customization.controller');

router.get('/', getOptions);
router.get('/check', checkAvailability);
router.get('/my-requests', getMyRequests);
router.post('/requests', submitRequest);
router.put('/requests/:id/status', adminMiddleware, updateRequestStatus);

module.exports = router;
