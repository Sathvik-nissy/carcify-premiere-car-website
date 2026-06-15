const favoriteService = require('../services/favorite.service');

const getUserFavorites = async (req, res, next) => {
  try {
    const favorites = await favoriteService.getUserFavorites(req.user.id);
    res.json(favorites);
  } catch (err) {
    next(err);
  }
};

const addFavorite = async (req, res, next) => {
  try {
    const { carId } = req.body;
    if (!carId) return res.status(400).json({ message: 'carId is required' });
    const favorite = await favoriteService.addFavorite(req.user.id, carId);
    res.status(201).json(favorite);
  } catch (err) {
    next(err);
  }
};

const removeFavorite = async (req, res, next) => {
  try {
    await favoriteService.removeFavorite(req.params.id, req.user.id);
    res.json({ message: 'Removed from favorites' });
  } catch (err) {
    next(err);
  }
};

module.exports = { getUserFavorites, addFavorite, removeFavorite };
