const mongoose = require('mongoose');

const inventorySchema = new mongoose.Schema({
  carId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Car',
    required: [true, 'Car reference is required'],
  },
  showroomId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Showroom',
    required: [true, 'Showroom reference is required'],
  },
  stock: {
    type: Number,
    required: [true, 'Stock count is required'],
    min: 0,
    default: 0,
  },
  available: {
    type: Boolean,
    default: true,
  },
  expectedDelivery: {
    type: Date,
  },
}, { timestamps: true });

module.exports = mongoose.model('Inventory', inventorySchema);
