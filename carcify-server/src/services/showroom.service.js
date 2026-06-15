const Showroom = require('../models/Showroom.model');

const getAllShowrooms = async () => Showroom.find().sort({ city: 1 });

const getShowroomById = async (id) => {
  const showroom = await Showroom.findById(id).populate('customizationCapabilities');
  if (!showroom) {
    const err = new Error('Showroom not found');
    err.status = 404;
    throw err;
  }
  return showroom;
};

module.exports = { getAllShowrooms, getShowroomById };
