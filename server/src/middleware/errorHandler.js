/**
 * Converts thrown errors (including Sequelize validation errors and
 * multer upload errors) into consistent JSON responses instead of
 * leaking stack traces or crashing the process.
 */
function errorHandler(err, req, res, next) {
  console.error(err);

  // Sequelize validation / uniqueness errors
  if (err.name === 'SequelizeValidationError' || err.name === 'SequelizeUniqueConstraintError') {
    const errors = err.errors.map((e) => ({ field: e.path, message: e.message }));
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors,
    });
  }

  if (err.name === 'SequelizeForeignKeyConstraintError') {
    return res.status(400).json({
      success: false,
      message: 'This record is linked to other data and cannot be modified in that way.',
    });
  }

  // Multer file upload errors
  if (err.name === 'MulterError') {
    return res.status(400).json({
      success: false,
      message: `Image upload failed: ${err.message}`,
    });
  }

  if (err.status) {
    return res.status(err.status).json({ success: false, message: err.message });
  }

  return res.status(500).json({
    success: false,
    message: 'An unexpected server error occurred. Please try again.',
  });
}

function notFoundHandler(req, res) {
  res.status(404).json({ success: false, message: 'Route not found' });
}

module.exports = { errorHandler, notFoundHandler };
