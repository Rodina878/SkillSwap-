let errorHandler = (err, req, res, next) => {
  let statusCode = err.statusCode || 500;
  let message = err.message || "something went wrong";

  if (err.name === "ValidationError") {
    statusCode = 400;
    message = Object.values(err.errors).map((e) => e.message).join(", ");
  } else if (err.code === 11000) {
    statusCode = 409;
    message = "email already exists";
  } else if (err.type === "entity.parse.failed") {
    statusCode = 400;
    message = "invalid JSON body";
  }

  if (statusCode >= 500 && !err.isOperational) {
    console.error(err);
    message = "internal server error";
  }

  res.status(statusCode).json({
    message: statusCode >= 500 ? "error" : "fail",
    data: message,
  });
};

module.exports = errorHandler;