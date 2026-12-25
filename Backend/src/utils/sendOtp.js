const nodemailer = require("nodemailer");

let sendOtp = async (email, name, otp) => {
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    console.log(`(email is not configured) OTP for ${name} : ${otp}`);
    return;
  }

  let transporter = nodemailer.createTransport({
    service: "gmail",
    auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS },
  });

  await transporter.sendMail({
    from: `"SkillSwap" <${process.env.EMAIL_USER}>`,
    to: email,
    subject: "Your password reset code",
    text: `Hello ${name}, your OTP is ${otp}. It is valid for 10 minutes.`,
  });
};

module.exports = sendOtp;