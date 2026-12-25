const jwt = require("jsonwebtoken");
let ApiError = require("../utils/apiError");

let auth = (req, res, next) => {
  let token = req.headers.authorization?.split(" ")[1];
  if (!token) throw new ApiError("you must login first", 401);

  try {
    req.user = jwt.verify(token, process.env.SECRET);
  } catch (error) {
    throw new ApiError("invalid or expired token", 401);
  }
  next();
};

module.exports = auth;