const User = require('../models/User');
const authService = require('../services/authService');

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const result = await authService.loginUser(email, password, req.requestIp);
    res.json(result);
  } catch (error) {
    next(error);
  }
};

const logout = async (req, res, next) => {
  try {
    res.json({ message: 'Logged out' });
  } catch (error) {
    next(error);
  }
};

const currentUser = async (req, res, next) => {
  try {
    if (!req.user?.id) {
      const err = new Error('Not authenticated');
      err.status = 401;
      throw err;
    }

    const user = await User.findById(req.user.id).select('-password');
    if (!user) {
      const err = new Error('User not found');
      err.status = 404;
      throw err;
    }

    res.json({ user });
  } catch (error) {
    next(error);
  }
};

module.exports = { login, logout, currentUser };
