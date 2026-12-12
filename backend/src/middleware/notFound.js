const AppError = require("../utils/AppError");

const notFound = (req, _res, next) => {
  const error = new AppError(
    `Route not found: ${req.originalUrl}`,
    404
  );

  next(error);
};

module.exports = notFound;
