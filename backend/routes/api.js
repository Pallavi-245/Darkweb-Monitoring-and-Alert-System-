const express = require('express');
const router = express.Router();

const { checkUrl } = require('../controllers/checkController');
const { getAlerts } = require('../controllers/alertController');
const { getStats } = require('../controllers/statController');
const { getThreatFeed } = require('../controllers/threatController');
const { performSearch } = require('../controllers/searchController');
const { registerUser, loginUser, getMe, updateWatchlist } = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');

// Auth Routes
router.post('/auth/register', registerUser);
router.post('/auth/login', loginUser);
router.get('/auth/me', protect, getMe);
router.put('/auth/watchlist', protect, updateWatchlist);

// Protected Dashboard Routes
router.post('/search', protect, performSearch);
router.get('/alerts', protect, getAlerts);
router.get('/stats', protect, getStats);

// Public Extension Routes (Needed by background scripts)
router.post('/check-url', checkUrl);
router.get('/threat-feed', getThreatFeed);

module.exports = router;
