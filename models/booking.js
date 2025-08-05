const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  userId: mongoose.Schema.Types.ObjectId,
  trainId: mongoose.Schema.Types.ObjectId,
  travelDate: Date,
  seatNumber: String,
});

module.exports = mongoose.model('Booking', bookingSchema);
