const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

let nameRules = (field) => ({
  type: String,
  required: [true, `${field} is required`],
  trim: true,
  minlength: [3, `${field} must be at least 3 characters`],
  maxlength: [24, `${field} must be at most 24 characters`],
  match: [/^\p{Lu}[\p{L}\p{M} .'-]+$/u, `${field} must start with a capital letter`],
});

let userSchema = mongoose.Schema(
  {
    firstName: nameRules("firstName"),
    lastName: nameRules("lastName"),
    email: {
      type: String,
      required: [true, "email is required"],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, "email is not valid"],
    },
    password: { type: String, required: [true, "password is required"] },
    bio: { type: String, default: "" },
    skillsOffered: [String],
    skillsWanted: [String],
    role: { type: String, enum: ["user", "admin"], default: "user" },
    resetOtp: { type: String, select: false },
resetOtpExpires: { type: Date, select: false },
resetOtpAttempts: { type: Number, select: false },
  },
  { timestamps: true }
);

userSchema.pre("save", async function () {
  if (!this.isModified("password")) return;
  let salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

userSchema.set("toJSON", {
  transform: (doc, ret) => {
    delete ret.password;
    return ret;
  },
});

module.exports = mongoose.model("User", userSchema);