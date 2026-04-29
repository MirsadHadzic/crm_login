function errorMiddleware(error, req, res, next) {
  const isValidationError = error.name === "ValidationError";
  const statusCode = isValidationError ? 400 : error.statusCode || 500;
  const message = isValidationError
    ? "Invalid request payload"
    : error.message || "Internal server error";

  if (process.env.NODE_ENV !== "test") {
    // eslint-disable-next-line no-console
    console.error(error);
  }

  res.status(statusCode).json({
    error: message,
  });
}

module.exports = errorMiddleware;
