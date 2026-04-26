export function notFound(req, res, next) {
  const error = new Error(`Route not found: ${req.originalUrl}`);
  error.statusCode = 404;
  next(error);
}

export function errorHandler(error, _req, res, _next) {
  const statusCode = error.statusCode || 500;

  if (error.name === 'ValidationError') {
    return res.status(400).json({
      message: 'Validation failed',
      errors: Object.values(error.errors).map((entry) => entry.message)
    });
  }

  if (error.code === 11000) {
    return res.status(409).json({ message: 'Email is already registered' });
  }

  res.status(statusCode).json({
    message: error.message || 'Server error'
  });
}
