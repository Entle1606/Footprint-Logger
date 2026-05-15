const mongoose = require('mongoose');

const activitySchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    activityType: {
      type: String,
      enum: ['transport', 'food', 'energy', 'shopping', 'waste'],
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    distance: {
      type: Number,
      default: 0,
    },
    duration: {
      type: Number,
      default: 0,
    },
    emissions: {
      type: Number,
      default: 0,
    },
    date: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

activitySchema.pre('save', function () {
  const emissionFactors = {
    transport: 0.21,
    food: 2.5,
    energy: 0.5,
    shopping: 1.5,
    waste: 0.1,
  };

  const factor = emissionFactors[this.activityType] || 1;
  this.emissions = this.distance > 0
    ? this.distance * factor
    : this.duration > 0
    ? this.duration * factor
    : factor;
});

module.exports = mongoose.model('Activity', activitySchema);