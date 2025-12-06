const express = require('express');
const { getLogs, getRecentLogs } = require('../controllers/logController');
const { authenticate } = require('../middleware/authMiddleware');
const { authorizeRoles } = require('../middleware/roleMiddleware');
const activityLogger = require('../middleware/activityLogger');

const router = express.Router();

router.use(authenticate);

router.get('/recent', activityLogger, getRecentLogs);

router.use(authorizeRoles('admin'));
router.use(activityLogger);
router.get('/', getLogs);

module.exports = router;
