const showroomService = require('../services/showroom.service');

const getAllShowrooms = async (req, res, next) => {
  try {
    const showrooms = await showroomService.getAllShowrooms();
    res.json(showrooms);
  } catch (err) {
    next(err);
  }
};

const getShowroomById = async (req, res, next) => {
  try {
    const showroom = await showroomService.getShowroomById(req.params.id);
    res.json(showroom);
  } catch (err) {
    next(err);
  }
};

module.exports = { getAllShowrooms, getShowroomById };
