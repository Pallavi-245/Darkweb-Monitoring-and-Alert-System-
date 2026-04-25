const Threat = require('../models/Threat');
const breachesData = require('../data/breaches.json');

const loadTorFeed = async () => {
  try {
    const count = await Threat.countDocuments();
    if (count === 0) {
      await Threat.insertMany(breachesData);
      console.log('✅ Loaded initial Tor intelligence dataset.');
    }
  } catch (error) {
    console.error('❌ Failed to load Tor feed:', error);
  }
};

const simulateNewThreats = () => {
  const domains = ['evil-corp.ru', 'hackers-login.xyz', 'crypto-scam.io', 'fake-paypal-verify.com'];
  const sources = ['tor_forum_omega', 'darknet_market_zeta', 'pastebin_leak'];

  setInterval(async () => {
    try {
      const newThreat = new Threat({
        url: domains[Math.floor(Math.random() * domains.length)],
        risk: Math.random() > 0.5 ? 'HIGH' : 'CRITICAL',
        source: sources[Math.floor(Math.random() * sources.length)],
        sourceType: 'TOR',
        type: 'simulated_threat',
        confidence: Number((0.8 + Math.random() * 0.19).toFixed(2)),
        date: new Date().toISOString().split('T')[0]
      });
      await newThreat.save();
      // console.log(`🌑 Simulated new Tor Threat: ${newThreat.url}`);
    } catch (error) {
      console.error('Simulation error:', error);
    }
  }, 15000); // Simulate every 15 seconds
};

module.exports = {
  loadTorFeed,
  simulateNewThreats
};
