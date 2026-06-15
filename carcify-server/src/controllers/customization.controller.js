const mongoose = require('mongoose');
const customizationService = require('../services/customization.service');

const getOptions = async (req, res, next) => {
  try {
    const options = await customizationService.getOptions(req.query);
    res.json(options);
  } catch (err) {
    next(err);
  }
};

const checkAvailability = async (req, res, next) => {
  try {
    const { optionIds } = req.query;
    if (!optionIds) return res.status(400).json({ message: 'optionIds query param is required' });

    const ids = optionIds.split(',').map((id) => id.trim()).filter(Boolean);
    if (ids.length === 0) return res.status(400).json({ message: 'Provide at least one optionId' });
    if (ids.length > 8) return res.status(400).json({ message: 'Maximum 8 options per request' });

    const invalid = ids.filter((id) => !mongoose.isValidObjectId(id));
    if (invalid.length > 0) return res.status(400).json({ message: 'Invalid option IDs provided' });

    const showrooms = await customizationService.checkAvailability(ids);
    res.json(showrooms);
  } catch (err) {
    next(err);
  }
};

const getMyRequests = async (req, res, next) => {
  try {
    const requests = await customizationService.getMyRequests(req.user.id);
    res.json(requests);
  } catch (err) {
    next(err);
  }
};

const submitRequest = async (req, res, next) => {
  try {
    const { carId, showroomId, optionIds, notes } = req.body;
    if (!carId || !showroomId || !optionIds || optionIds.length === 0) {
      return res.status(400).json({ message: 'carId, showroomId and optionIds are required' });
    }
    const request = await customizationService.submitRequest({
      userId: req.user.id,
      carId,
      showroomId,
      optionIds,
      notes,
    });
    res.status(201).json(request);
  } catch (err) {
    next(err);
  }
};

const updateRequestStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    if (!['pending', 'approved', 'rejected'].includes(status)) {
      return res.status(400).json({ message: 'Status must be pending, approved, or rejected' });
    }
    const request = await customizationService.updateRequestStatus(req.params.id, status);
    res.json(request);
  } catch (err) {
    next(err);
  }
};

module.exports = { getOptions, checkAvailability, getMyRequests, submitRequest, updateRequestStatus };
