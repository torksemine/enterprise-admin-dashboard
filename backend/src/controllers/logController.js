const logService = require('../services/logService');

const getLogs = async (req, res, next) => {
  try {
    const result = await logService.getLogs({
      page: req.query.page,
      limit: req.query.limit,
      user: req.query.user,
      action: req.query.action,
    });
    await logService.logActivity(
      req.user?.id,
      'Access Logs',
      `Accessed ${req.method} ${req.originalUrl}`,
      req.requestIp
    );
    res.json(result);
  } catch (error) {
    next(error);
  }
};

const getRecentLogs = async (req, res, next) => {
  try {
    const logs = await logService.getRecentLogs();
    await logService.logActivity(
      req.user?.id,
      'Access Logs Recent',
      `Accessed ${req.method} ${req.originalUrl}`,
      req.requestIp
    );
    res.json(logs);
  } catch (error) {
    next(error);
  }
};

module.exports = { getLogs, getRecentLogs };
