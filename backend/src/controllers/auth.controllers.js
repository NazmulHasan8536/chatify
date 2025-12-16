const { sendWelcomeEmail } = require("../emails/emailHandlers.email");
const token = require("../lib/utils.lib");
const User = require("../models/user.model");
const bcrypt = require("bcryptjs");
const ENV = require("../lib/env")

const signup = async (req, res) => {
  const { fullName, email, password } = req.body;

  try {
    if (!fullName || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    if (password.length < 6) {
      return res
        .status(400)
        .json({ message: "Password must be at least 6 characters" });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ message: "Invalid email format" });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "Email already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const savedUser = await User.create({
      fullName,
      email,
      password: hashedPassword,
    });

    // ✅ Correct token call
    token.generateToken(savedUser._id, res);

    // ✅ Send email BEFORE response
    try {
      await sendWelcomeEmail(
        savedUser.email,
        savedUser.fullName,
        ENV.CLIENT_URL
      );
      console.log("Welcome email sent to:", savedUser.email);
    } catch (emailError) {
      console.error("Welcome email failed:", emailError.message);
    }

    // ✅ Final response (LAST)
    return res.status(201).json({
      _id: savedUser._id,
      fullName: savedUser.fullName,
      email: savedUser.email,
      profilePic: savedUser.profilePic,
    });
  } catch (error) {
    console.error("Error in signup controller:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

module.exports = { signup };
