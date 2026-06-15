const mongoose = require('mongoose');

const showroomSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Showroom name is required'],
    trim: true,
  },
  address: {
    type: String,
    required: [true, 'Address is required'],
  },
  city: {
    type: String,
    required: [true, 'City is required'],
  },
  state: {
    type: String,
    required: [true, 'State is required'],
  },
  phone: {
    type: String,
    required: [true, 'Phone is required'],
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    lowercase: true,
  },
  coordinates: {
    lat: { type: Number, required: true },
    lng: { type: Number, required: true },
  },
  customizationCapabilities: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'CustomizationOption',
  }],
}, { timestamps: true });

module.exports = mongoose.model('Showroom', showroomSchema);
