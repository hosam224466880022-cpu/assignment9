const User = require("./user.model");
const bcrypt = require("bcrypt");
const sendEmail = require("../../utils/sendEmail");

exports.signup = async (req, res) => {
  const { username, email, password } = req.body;

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    return res.status(400).json({ message: "Email already exists" });
  }

  const hashedPassword = await bcrypt.hash(password, 8);

  const otp = Math.floor(100000 + Math.random() * 900000).toString();

  await User.create({
    username,
    email,
    password: hashedPassword,
    otp,
    isVerified: false
  });

  await sendEmail(email, otp);

  res.json({ message: "OTP sent to your email" });
};
exports.verifyOTP = async (req, res) => {
  const { email, otp } = req.body;

  const user = await User.findOne({ email });

  if (!user || user.otp !== otp) {
    return res.status(400).json({ message: "Invalid OTP" });
  }

  user.isVerified = true;
  user.otp = null;
  await user.save();

  res.json({ message: "Account verified successfully" });
};