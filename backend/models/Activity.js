const mongoose = require('mongoose');

const activitySchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  type: {
    type: String,
    required: true,
    enum: ['transport', 'electricity', 'food']
  },
  amount: {
    type: Number,
    required: true
  },
  carbonValue: {
    type: Number,
    required: true
  },
  date: {
    type: Date,
    default: Date.now
  }
});

// Calculate carbon value based on activity type
activitySchema.pre('save', function(next) {
  const carbonFactors = {
    transport: 0.2, // kg CO2 per km
    electricity: 0.5, // kg CO2 per kWh
    food: 2.5 // kg CO2 per meat meal
  };
  
  this.carbonValue = this.amount * carbonFactors[this.type];
  next();
});

module.exports = mongoose.model('Activity', activitySchema);
