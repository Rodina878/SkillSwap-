const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();
console.log("env folder:", process.cwd());
console.log("SECRET loaded:", Boolean(process.env.SECRET));
let usersRoutes = require("./src/routes/user");
let errorHandler = require("./src/middlewares/errorHandler");
let ApiError = require("./src/utils/apiError");

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("connected to db successfully"))
  .catch((err) => console.log(err.message));

let app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", usersRoutes);

app.use((req, res, next) => {
  throw new ApiError(`route ${req.method} ${req.originalUrl} not found`, 404);
});

app.use(errorHandler);

let port = process.env.PORT || 5000;
app.listen(port, () => console.log(`app listening on port ${port}`));