const mongoose = require('mongoose');

const alertSchema = new mongoose.Schema({
  query: { type: String },
  url: { type: String, required: true },
  risk: { type: String, required: true }, // LOW, MEDIUM, HIGH, CRITICAL
  source: { type: String },
  user: { type: String },
  timestamp: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Alert', alertSchema);
