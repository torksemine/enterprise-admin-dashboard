const express = require('express');
const { getOverviewStats, getUserGrowth } = require('../controllers/statsController');
const { authenticate } = require('../middleware/authMiddleware');
const activityLogger = require('../middleware/activityLogger');

const router = express.Router();

router.use(authenticate);
router.use(activityLogger);

router.get('/overview', getOverviewStats);
router.get('/user-growth', getUserGrowth);

module.exports = router;
