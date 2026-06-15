const mongoose = require('mongoose');

const customizationRequestSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'User reference is required'],
    index: true,
  },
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
  options: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'CustomizationOption',
    required: true,
  }],
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected'],
    default: 'pending',
    index: true,
  },
  notes: {
    type: String,
    maxlength: 1000,
    default: '',
  },
  totalPriceAdd: {
    type: Number,
    required: [true, 'Total price addition is required'],
  },
}, { timestamps: true });

customizationRequestSchema.index({ userId: 1, status: 1 });

module.exports = mongoose.model('CustomizationRequest', customizationRequestSchema);
