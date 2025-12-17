const JWT = require("jsonwebtoken");
const User = require("../models/user.model");
const ENV = require("../lib/env");

const protectedRoute = async (req, res, next) => {
  try {
    const token = req.cookies.jwt; // cookie name match করুন

    if (!token) {
      return res
        .status(401)
        .json({ message: "Unauthorized - No token provided" });
    }

    // ✅ Correct verify
    const decoded = JWT.verify(token, ENV.JWT_SECRET);

    const user = await User.findById(decoded.userId).select("-password");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    req.user = user;
    next();
  } catch (error) {
    console.log("Error in Protected Route:", error.message);

    if (error.name === "JsonWebTokenError") {
      return res.status(401).json({ message: "Invalid token" });
    }

    if (error.name === "TokenExpiredError") {
      return res.status(401).json({ message: "Token expired" });
    }

    return res.status(500).json({ message: "Internal Server Error" });
  }
};

module.exports = protectedRoute;
