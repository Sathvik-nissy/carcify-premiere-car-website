const Favorite = require('../models/Favorite.model');

const getUserFavorites = async (userId) =>
  Favorite.find({ userId }).populate('carId').sort({ createdAt: -1 });

const addFavorite = async (userId, carId) => Favorite.create({ userId, carId });

const removeFavorite = async (id, userId) => {
  const fav = await Favorite.findOneAndDelete({ _id: id, userId });
  if (!fav) {
    const err = new Error('Favorite not found');
    err.status = 404;
    throw err;
  }
};

const isFavorited = async (userId, carId) => {
  const fav = await Favorite.findOne({ userId, carId });
  return !!fav;
};

const getFavoriteByCarId = async (userId, carId) =>
  Favorite.findOne({ userId, carId });

module.exports = { getUserFavorites, addFavorite, removeFavorite, isFavorited, getFavoriteByCarId };
