function errorHandler(err, req, res, next) {
  console.error(err);

  const status = err.statusCode || 500;

  res.status(status).json({
    status: 'error',
    message: err.message || 'Error interno del servidor',
  });
}

module.exports = errorHandler;
