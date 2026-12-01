// Wraps an async route handler so rejected promises are forwarded to Express errorHandler.
// Avoids repetitive try/catch blocks inside every route.
const asyncHandler = fn => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);

// Centralized error handler.
// Returns the error status code (default 500) and message.
// Logs the full error only for 5xx (server) errors; client errors are not logged.
function errorHandler(err, req, res, next) {
  const status = err.status || 500;
  const message = status < 500 ? err.message : 'Internal server error';
  if (status >= 500) console.error(err);
  res.status(status).json({ error: message });
}

module.exports = { asyncHandler, errorHandler };
