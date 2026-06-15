const mongoose = require('mongoose');

const customizationOptionSchema = new mongoose.Schema({
  category: {
    type: String,
    enum: ['engine', 'color_interior', 'performance', 'wheels_brakes'],
    required: [true, 'Category is required'],
    index: true,
  },
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true,
  },
  description: {
    type: String,
    required: [true, 'Description is required'],
  },
  compatibleBrands: {
    type: [String],
    default: ['ALL'],
  },
  priceAdd: {
    type: Number,
    required: [true, 'Price addition is required'],
    min: 0,
  },
  available: {
    type: Boolean,
    default: true,
  },
}, { timestamps: true });

module.exports = mongoose.model('CustomizationOption', customizationOptionSchema);
