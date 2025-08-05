const mongoose = require('mongoose');

const trainSchema = new mongoose.Schema({
  name: String,
  from: String,
  to: String,
  departureTime: String,
  seatsAvailable: Number
});

module.exports = mongoose.model('Train', trainSchema);
