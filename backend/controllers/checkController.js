const Alert = require('../models/Alert');
const Log = require('../models/Log');
const Threat = require('../models/Threat');

const checkUrl = async (req, res) => {
  try {
    const { url, user, query } = req.body;

    if (!url) {
      return res.status(400).json({ message: 'URL is required' });
    }

    // 1. Check Threat Intelligence Feed (Database)
    const threatMatch = await Threat.findOne({ url: { $regex: url, $options: 'i' } });

    if (threatMatch) {
      // It's a known threat, log the alert and return BLOCKED
      const alert = new Alert({
        query,
        url,
        risk: threatMatch.risk,
        source: threatMatch.source,
        user: user || 'anonymous'
      });
      await alert.save();

      return res.status(200).json({
        status: 'BLOCKED',
        risk: threatMatch.risk,
        source: threatMatch.source
      });
    }

    // 2. Rule-Based Heuristics Engine (Fallback)
    const suspiciousTLDs = ['.xyz', '.ru', '.tk', '.pw', '.top'];
    const phishingKeywords = ['login', 'verify', 'update', 'secure', 'bank', 'wallet', 'account'];

    const hasSuspiciousTLD = suspiciousTLDs.some(tld => url.toLowerCase().endsWith(tld));
    const hasPhishingKeyword = phishingKeywords.some(kw => url.toLowerCase().includes(kw));
    const isDarkWeb = url.toLowerCase().endsWith('.onion');

    if (isDarkWeb || hasSuspiciousTLD || hasPhishingKeyword) {
      let risk = 'MEDIUM';
      let source = 'Heuristic Rule Engine';
      
      if (isDarkWeb) {
        risk = 'CRITICAL';
        source = 'Tor Dark Web Interceptor';
      } else if (hasSuspiciousTLD && hasPhishingKeyword) {
        risk = 'HIGH';
      }
      
      const alert = new Alert({
        query,
        url,
        risk,
        source,
        user: user || 'anonymous'
      });
      await alert.save();

      return res.status(200).json({
        status: 'BLOCKED',
        risk,
        source
      });
    }

    // 3. If Safe, log the safe visit and allow
    const safeLog = new Log({
      query,
      url,
      status: 'SAFE',
      user: user || 'anonymous'
    });
    await safeLog.save();

    return res.status(200).json({
      status: 'SAFE',
      risk: 'NONE',
      source: 'verified_clean'
    });

  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = {
  checkUrl
};
