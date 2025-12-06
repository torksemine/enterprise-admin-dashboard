const { verifyToken } = require('../services/authService');

const authenticate = (req, res, next) => {
  if (req.method === 'OPTIONS') {
    return next();
  }

  req.requestIp = req.headers['x-forwarded-for'] || req.socket.remoteAddress || req.ip;

  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Authentication required' });
  }

  const token = authHeader.split(' ')[1];

  try {
    const decoded = verifyToken(token);
    req.user = decoded;
    return next();
  } catch (error) {
    const message = error.name === 'TokenExpiredError' ? 'Token expired' : 'Invalid token';
    return res.status(401).json({ message });
  }
};

module.exports = { authenticate };
