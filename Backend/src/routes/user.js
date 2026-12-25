const express = require("express");
let router = express.Router();

let auth = require("../middlewares/auth");
let { saveUser, login, forgotPassword, verifyOtp, resetPassword ,saveSkills,getMe,getMatches} = require("../controllers/user");

router.post("/register", saveUser);
router.post("/login", login);
router.post("/forgot-password", forgotPassword);
router.post("/verify-otp", verifyOtp);
router.post("/reset-password", resetPassword);
router.put("/skills", auth, saveSkills);
router.get("/me", auth, getMe);
router.get("/matches", auth, getMatches);



module.exports = router;