export function errorHandler(err, req, res, _next) {
  // Log the error here or with a logger like pino/winston
  console.error(err);
  const status = err.status || 500;
  res.status(status).json({
    error: {
      message: err.message || 'Internal server error',
    },
  });
}

