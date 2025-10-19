const { HTTP_STATUS, MESSAGES } = require("../config/constants");
const logger = require("../utils/logger");

const errorHandler = (err, req, res, next) => {
  logger.error(err.stack);



  // Mongoose validation error
  if (err.name === "ValidationError") {
    const errors = Object.values(err.errors).map((e) => e.message);
    return res.status(HTTP_STATUS.BAD_REQUEST).json({
      success: false,
      message: MESSAGES.VALIDATION_ERROR,
      errors,
    });
  }

  // Mongoose duplicate key error
  if (err.code === 11000) {
    const field = Object.keys(err.keyPattern)[0];
    const message = `${field.charAt(0).toUpperCase() + field.slice(1)} already exists`;
    return res.status(HTTP_STATUS.CONFLICT).json({
      success: false,
      message: message,
    });
  }

  // JWT error
  if (err.name === "JsonWebTokenError") {
    return res.status(HTTP_STATUS.UNAUTHORIZED).json({
      success: false,
      message: MESSAGES.INVALID_TOKEN,
    });
  }

  // Mongoose cast error
  if (err.name === "CastError") {
    return res.status(HTTP_STATUS.BAD_REQUEST).json({
      success: false,
      message: MESSAGES.INVALID_ID,
    });
  }



  const statusCode = err.statusCode || HTTP_STATUS.INTERNAL_SERVER_ERROR;
  const message = MESSAGES.SERVER_ERROR;

  res.status(statusCode).json({
    success: false,
    message,
  });
};

const notFoundHandler = (req, res) => {
  const language = req.language || 'en';
  res.status(HTTP_STATUS.NOT_FOUND).json({
    success: false,
    message: `Route ${req.originalUrl} not found`,
  });
};

module.exports = { errorHandler, notFoundHandler };