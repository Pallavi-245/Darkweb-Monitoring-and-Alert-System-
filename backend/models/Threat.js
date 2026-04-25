const mongoose = require('mongoose');

const threatSchema = new mongoose.Schema({
  url: { type: String, required: true },
  risk: { type: String, required: true },
  source: { type: String },
  sourceType: { type: String, default: 'OPEN_WEB' }, // TOR or OPEN_WEB
  type: { type: String }, // phishing, malware, etc.
  confidence: { type: Number },
  date: { type: String },
  active: { type: Boolean, default: true }
});

module.exports = mongoose.model('Threat', threatSchema);
