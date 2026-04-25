const Alert = require('../models/Alert');
const Log = require('../models/Log');
const Threat = require('../models/Threat');

const getStats = async (req, res) => {
  try {
    const totalAlerts = await Alert.countDocuments();
    const safeSearches = await Log.countDocuments({ status: 'SAFE' }) + await Log.countDocuments({ status: 'SEARCHED' });
    const totalThreats = await Threat.countDocuments();
    
    // Risk distribution
    const riskDistribution = {
      LOW: await Alert.countDocuments({ risk: 'LOW' }),
      MEDIUM: await Alert.countDocuments({ risk: 'MEDIUM' }),
      HIGH: await Alert.countDocuments({ risk: 'HIGH' }),
      CRITICAL: await Alert.countDocuments({ risk: 'CRITICAL' })
    };

    res.status(200).json({
      totalAlerts,
      safeSearches,
      totalThreats,
      totalSearches: totalAlerts + safeSearches,
      riskDistribution
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = {
  getStats
};
