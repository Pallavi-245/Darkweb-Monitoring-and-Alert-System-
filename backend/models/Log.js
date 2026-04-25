const mongoose = require('mongoose');

const logSchema = new mongoose.Schema({
  query: { type: String },
  url: { type: String, required: true },
  status: { type: String, required: true }, // SAFE or BLOCKED
  user: { type: String },
  timestamp: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Log', logSchema);
