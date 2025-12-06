const authorizeRoles = (...allowedRoles) => (req, res, next) => {
  const userRole = req.user?.role;
  if (!userRole || !allowedRoles.includes(userRole)) {
    return res.status(403).json({ message: 'Forbidden' });
  }
  next();
};

module.exports = { authorizeRoles };
