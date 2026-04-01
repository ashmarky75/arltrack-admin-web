const generateOTP = require("../utils/generateOTP");
const jwt = require("jsonwebtoken");

let otpStore = {}; // temporary storage (use Redis or DB in production)

exports.login = async (req, res) => {

  const { email, password } = req.body;

  // example validation
  if (email !== "test@gmail.com" || password !== "12345678") {
    return res.status(401).json({ error: "Invalid email or password" });
  }

  res.json({ message: "Login success, OTP required" });

};

exports.sendOTP = async (req, res) => {

  const { email } = req.body;

  const otp = generateOTP();

  otpStore[email] = otp;

  console.log("OTP:", otp); // replace with SMS/email service

  res.json({ message: "OTP sent" });

};

exports.verifyOTP = async (req, res) => {

  const { email, otp } = req.body;

  if (otpStore[email] !== otp) {
    return res.status(400).json({ error: "Invalid OTP" });
  }

  delete otpStore[email];

  const token = jwt.sign(
    { email },
    process.env.JWT_SECRET,
    { expiresIn: "1h" }
  );

  res.json({
    message: "Login successful",
    token
  });

};