const ActivityLog = require('../models/ActivityLog');

const logActivity = async (userId, action, details, ip) => {
  try {
    await ActivityLog.create({ userId, action, details, ip });
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Activity log failed:', error.message);
  }
};

const getLogs = async ({ page = 1, limit = 20, user, action }) => {
  const sanitizedPage = Math.max(1, parseInt(page, 10) || 1);
  const sanitizedLimit = Math.min(100, Math.max(1, parseInt(limit, 10) || 20));

  const filter = {};
  if (user) filter.userId = user;
  if (action) filter.action = { $regex: action, $options: 'i' };

  const [total, logs] = await Promise.all([
    ActivityLog.countDocuments(filter),
    ActivityLog.find(filter)
      .sort({ timestamp: -1 })
      .skip((sanitizedPage - 1) * sanitizedLimit)
      .limit(sanitizedLimit)
      .populate('userId', 'name email role')
      .lean(),
  ]);

  return {
    data: logs,
    page: sanitizedPage,
    limit: sanitizedLimit,
    total,
    totalPages: Math.ceil(total / sanitizedLimit) || 1,
  };
};

const getRecentLogs = async () => {
  const logs = await ActivityLog.find()
    .sort({ timestamp: -1 })
    .limit(20)
    .populate('userId', 'name email role')
    .lean();
  return logs;
};

module.exports = {
  logActivity,
  getLogs,
  getRecentLogs,
};
