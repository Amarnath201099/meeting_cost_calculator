const mongoose = require('mongoose');

const meetingSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true // Now meetings can only be saved by registered accounts
    },
    agenda: {
      type: String,
      required: [true, 'Meeting agenda description is required'],
      trim: true
    },
    durationMinutes: { type: Number, required: true },
    totalCostInINR: { type: Number, required: true },
    attendeeCount: { type: Number, required: true },
    recommendationStatus: { type: String, required: true }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Meeting', meetingSchema);