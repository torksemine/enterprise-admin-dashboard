const { logActivity } = require('../services/logService');

const activityLogger = (req, res, next) => {
  // Avoid blocking the response; log asynchronously.
  logActivity(req.user?.id, 'Access', `Accessed ${req.method} ${req.originalUrl}`, req.requestIp);
  next();
};

module.exports = activityLogger;
