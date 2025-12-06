// Centralized error handler to ensure consistent responses.
// eslint-disable-next-line no-unused-vars
const errorHandler = (err, req, res, next) => {
  const status = err.status || 500;
  const message = err.message || 'Server error';
  // eslint-disable-next-line no-console
  console.error(err);
  res.status(status).json({ message });
};

module.exports = errorHandler;
