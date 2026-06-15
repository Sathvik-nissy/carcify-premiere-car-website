const mongoose = require('mongoose');

const carSchema = new mongoose.Schema({
  brand: {
    type: String,
    required: [true, 'Brand is required'],
    trim: true,
    index: true,
  },
  model: {
    type: String,
    required: [true, 'Model is required'],
    trim: true,
  },
  year: {
    type: Number,
    required: [true, 'Year is required'],
  },
  price: {
    type: Number,
    required: [true, 'Price is required'],
    index: true,
  },
  fuelType: {
    type: String,
    enum: ['Petrol', 'Electric', 'Hybrid', 'Diesel'],
    required: [true, 'Fuel type is required'],
    index: true,
  },
  transmission: {
    type: String,
    enum: ['Automatic', 'Manual'],
    required: [true, 'Transmission is required'],
  },
  engine: {
    type: String,
    required: [true, 'Engine info is required'],
  },
  mileage: {
    type: String,
  },
  horsepower: {
    type: Number,
    required: [true, 'Horsepower is required'],
  },
  colorOptions: {
    type: [String],
    default: [],
  },
  images: {
    type: [String],
    default: [],
  },
  description: {
    type: String,
    required: [true, 'Description is required'],
  },
  specifications: {
    type: mongoose.Schema.Types.Mixed,
    default: {},
  },
}, { timestamps: true });

module.exports = mongoose.model('Car', carSchema);
