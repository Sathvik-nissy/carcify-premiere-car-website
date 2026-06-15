const mongoose = require('mongoose');

const favoriteSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'User reference is required'],
  },
  carId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Car',
    required: [true, 'Car reference is required'],
  },
}, { timestamps: true });

favoriteSchema.index({ userId: 1, carId: 1 }, { unique: true });

module.exports = mongoose.model('Favorite', favoriteSchema);
