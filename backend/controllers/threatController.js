const Threat = require('../models/Threat');

const getThreatFeed = async (req, res) => {
  try {
    const { sourceType } = req.query;
    let query = {};
    if (sourceType) {
      query.sourceType = sourceType;
    }
    const threats = await Threat.find(query).sort({ _id: -1 }).limit(100);
    res.status(200).json(threats);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = {
  getThreatFeed
};
