const User = require('../models/User');
const ActivityLog = require('../models/ActivityLog');

const getOverviewStats = async () => {
  const [totalUsers, activeUsers, totalLogs] = await Promise.all([
    User.countDocuments(),
    User.countDocuments({ isActive: true }),
    ActivityLog.countDocuments(),
  ]);

  return { totalUsers, activeUsers, totalLogs };
};

const getUserGrowth = async () => [
  { month: 'Jan', users: 120 },
  { month: 'Feb', users: 150 },
  { month: 'Mar', users: 180 },
  { month: 'Apr', users: 210 },
  { month: 'May', users: 250 },
  { month: 'Jun', users: 290 },
  { month: 'Jul', users: 330 },
  { month: 'Aug', users: 360 },
  { month: 'Sep', users: 390 },
  { month: 'Oct', users: 430 },
  { month: 'Nov', users: 470 },
  { month: 'Dec', users: 520 },
];

module.exports = { getOverviewStats, getUserGrowth };
