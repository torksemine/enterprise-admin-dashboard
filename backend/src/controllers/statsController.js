const statsService = require('../services/statsService');

const getOverviewStats = async (req, res, next) => {
  try {
    const result = await statsService.getOverviewStats();
    res.json(result);
  } catch (error) {
    next(error);
  }
};

const getUserGrowth = async (req, res, next) => {
  try {
    const growth = await statsService.getUserGrowth();
    res.json(growth);
  } catch (error) {
    next(error);
  }
};

module.exports = { getOverviewStats, getUserGrowth };
