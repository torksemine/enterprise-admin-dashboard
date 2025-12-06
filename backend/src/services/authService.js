const jwt = require('jsonwebtoken');
const User = require('../models/User');
const logService = require('./logService');

const signToken = (payload) =>
  jwt.sign(payload, process.env.JWT_SECRET || 'dev-secret', { expiresIn: '1h' });

const verifyToken = (token) => jwt.verify(token, process.env.JWT_SECRET || 'dev-secret');

const loginUser = async (email, password, ip) => {
  if (!email || !password) {
    const err = new Error('Email and password are required');
    err.status = 400;
    throw err;
  }

  const user = await User.findOne({ email }).select('+password');
  if (!user) {
    const err = new Error('Invalid credentials');
    err.status = 401;
    throw err;
  }

  if (!user.isActive) {
    const err = new Error('User is inactive');
    err.status = 403;
    throw err;
  }

  const isMatch = await user.comparePassword(password);
  if (!isMatch) {
    const err = new Error('Invalid credentials');
    err.status = 401;
    throw err;
  }

  const payload = { id: user._id, role: user.role, email: user.email };
  const token = signToken(payload);

  logService.logActivity(user._id, 'Login', 'User logged in', ip);

  return {
    token,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
  };
};

module.exports = {
  signToken,
  verifyToken,
  loginUser,
};
