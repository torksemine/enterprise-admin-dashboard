const express = require('express');
const { login, logout, currentUser } = require('../controllers/authController');
const { authenticate } = require('../middleware/authMiddleware');
const activityLogger = require('../middleware/activityLogger');

const router = express.Router();

router.post('/login', login);
router.post('/logout', authenticate, activityLogger, logout);
router.get('/me', authenticate, activityLogger, currentUser);

module.exports = router;
