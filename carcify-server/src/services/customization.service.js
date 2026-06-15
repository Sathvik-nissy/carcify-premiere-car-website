const mongoose = require('mongoose');
const CustomizationOption = require('../models/CustomizationOption.model');
const CustomizationRequest = require('../models/CustomizationRequest.model');
const Showroom = require('../models/Showroom.model');

const getOptions = async ({ brand, category }) => {
  const filter = { available: true };
  if (category) filter.category = category;
  if (brand) {
    filter.$or = [{ compatibleBrands: 'ALL' }, { compatibleBrands: brand }];
  }
  return CustomizationOption.find(filter).sort({ category: 1, name: 1 });
};

const checkAvailability = async (optionIds) => {
  const objectIds = optionIds.map((id) => new mongoose.Types.ObjectId(id));
  const showrooms = await Showroom.find({
    customizationCapabilities: { $all: objectIds },
  }).select('name city state address phone email coordinates');
  return showrooms;
};

const submitRequest = async ({ userId, carId, showroomId, optionIds, notes }) => {
  const options = await CustomizationOption.find({ _id: { $in: optionIds }, available: true });
  if (options.length !== optionIds.length) {
    const err = new Error('One or more selected options are unavailable');
    err.status = 400;
    throw err;
  }
  const totalPriceAdd = options.reduce((sum, o) => sum + o.priceAdd, 0);
  return CustomizationRequest.create({
    userId,
    carId,
    showroomId,
    options: optionIds,
    notes,
    totalPriceAdd,
  });
};

const getMyRequests = async (userId) =>
  CustomizationRequest.find({ userId })
    .populate('carId', 'brand model year images')
    .populate('showroomId', 'name city')
    .populate('options', 'name category priceAdd')
    .sort({ createdAt: -1 });

const updateRequestStatus = async (id, status) => {
  const req = await CustomizationRequest.findByIdAndUpdate(
    id,
    { status },
    { new: true, runValidators: true }
  );
  if (!req) {
    const err = new Error('Request not found');
    err.status = 404;
    throw err;
  }
  return req;
};

module.exports = { getOptions, checkAvailability, submitRequest, getMyRequests, updateRequestStatus };
