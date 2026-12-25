let userModel = require("../models/user");
const jwt = require("jsonwebtoken");
let ApiError = require("../utils/apiError");
const bcrypt = require("bcryptjs");
const crypto = require("crypto");
let sendOtp = require("../utils/sendOtp");
let passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9\s])\S{8,}$/;

let saveUser = async (req, res) => {
  let { firstName, lastName, email, password } = req.body || {};

  if (typeof password !== "string" || !passwordRegex.test(password) || Buffer.byteLength(password) > 72) {
    throw new ApiError("password is weak", 400);
  }

  let user = await userModel.create({ firstName, lastName, email, password });

  let token = jwt.sign({ id: user._id, role: user.role }, process.env.SECRET, {
    expiresIn: "1d",
  });

  res.status(201).json({ message: "success", data: { token, user } });
};

let login = async (req, res) => {
  let { email, password } = req.body || {};

  if (typeof email !== "string" || typeof password !== "string" || !email || !password) {
    throw new ApiError("you must provide email and password", 400);
  }

  let user = await userModel.findOne({ email: email.trim().toLowerCase() });
  if (!user || !(await bcrypt.compare(password, user.password))) {
    throw new ApiError("invalid email or password", 401);
  }

  let token = jwt.sign({ id: user._id, role: user.role }, process.env.SECRET, {
    expiresIn: "1d",
  });

  res.status(200).json({ message: "success", data: { token, user } });
};


let forgotPassword = async (req, res) => {
  let { email } = req.body || {};
  if (typeof email !== "string" || !email) throw new ApiError("you must provide email", 400);

  let user = await userModel
    .findOne({ email: email.trim().toLowerCase() })
    .select("+resetOtpExpires");
  if (!user) throw new ApiError("user not found", 404);

  // استنى دقيقة قبل ما تبعت كود جديد
  if (user.resetOtpExpires && user.resetOtpExpires - Date.now() > 9 * 60 * 1000) {
    throw new ApiError("wait a minute before asking for a new code", 429);
  }

  let otp = crypto.randomInt(100000, 1000000).toString();
  user.resetOtp = await bcrypt.hash(otp, 10);
  user.resetOtpExpires = Date.now() + 10 * 60 * 1000;
  user.resetOtpAttempts = 0;
  await user.save({ validateModifiedOnly: true });

  try {
    await sendOtp(user.email, user.firstName, otp);
  } catch (error) {
    console.error(error.message);
    throw new ApiError("failed to send the email, try again later", 502);
  }

  res.status(200).json({ message: "success", data: "OTP was sent to your email" });
};

// بيتأكد من الكود، وأقصى حاجة 5 محاولات
let checkOtp = async (email, otp) => {
  if (typeof email !== "string" || typeof otp !== "string") {
    throw new ApiError("you must provide email and otp", 400);
  }

  let user = await userModel
    .findOneAndUpdate(
      {
        email: email.trim().toLowerCase(),
        resetOtpExpires: { $gt: Date.now() },
        resetOtpAttempts: { $lt: 5 },
      },
      { $inc: { resetOtpAttempts: 1 } }
    )
    .select("+resetOtp");

  if (!user || !user.resetOtp || !(await bcrypt.compare(otp, user.resetOtp))) {
    throw new ApiError("invalid or expired OTP", 400);
  }
  return user;
};

let verifyOtp = async (req, res) => {
  let { email, otp } = req.body || {};
  await checkOtp(email, otp);
  res.status(200).json({ message: "success", data: "OTP is correct" });
};

let resetPassword = async (req, res) => {
  let { email, otp, newPassword } = req.body || {};

  if (typeof newPassword !== "string" || !passwordRegex.test(newPassword) || Buffer.byteLength(newPassword) > 72) {
    throw new ApiError("password is weak", 400);
  }

  let user = await checkOtp(email, otp);
  user.password = newPassword; // pre("save") بيشفره
  user.resetOtp = undefined;
  user.resetOtpExpires = undefined;
  user.resetOtpAttempts = undefined;
  await user.save({ validateModifiedOnly: true });

  res.status(200).json({ message: "success", data: "password was reset successfully" });
};


let isSkillList = (list) =>
  Array.isArray(list) &&
  list.length <= 10 &&
  list.every((s) => typeof s === "string" && s.trim() && s.length <= 50);

let saveSkills = async (req, res) => {
  let { skillsOffered, skillsWanted } = req.body || {};
  if (!isSkillList(skillsOffered) || !isSkillList(skillsWanted)) {
    throw new ApiError("invalid skills", 400);
  }

  let user = await userModel.findByIdAndUpdate(
    req.user.id,
    { skillsOffered, skillsWanted },
    { new: true }
  );
  if (!user) throw new ApiError("user not found", 404);

  res.status(200).json({ message: "success", data: user });
};
let getMe = async (req, res) => {
  let user = await userModel.findById(req.user.id);
  if (!user) throw new ApiError("user not found", 404);
  res.status(200).json({ message: "success", data: user });
};

let getMatches = async (req, res) => {
  let me = await userModel.findById(req.user.id);
  if (!me) throw new ApiError("user not found", 404);
  let { skill } = req.query;

  let users = await userModel
    .find({
      _id: { $ne: me._id },
      skillsOffered: typeof skill === "string" ? skill : { $in: me.skillsWanted },
      skillsWanted: { $in: me.skillsOffered },
    })
    .select("firstName lastName skillsOffered skillsWanted");

  res.status(200).json({ message: "success", data: users });
};
module.exports = { saveUser, login, forgotPassword, verifyOtp, resetPassword, saveSkills, getMe, getMatches };
