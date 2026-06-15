const express = require('express');
const router = express.Router();
const { getUserFavorites, addFavorite, removeFavorite } = require('../controllers/favorite.controller');

router.get('/', getUserFavorites);
router.post('/', addFavorite);
router.delete('/:id', removeFavorite);

module.exports = router;
