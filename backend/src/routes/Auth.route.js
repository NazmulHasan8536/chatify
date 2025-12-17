const express = require("express");
const {
  signup,
  login,
  logout,
  updateProfile,
} = require("../controllers/auth.controllers.js");
const protectedRoute = require("../middleware/auth.middleware.js");

const router = express.Router();

router.post("/signup", signup);

router.post("/login", login);

router.post("/logout", logout);

router.put("/update-profile", protectedRoute, updateProfile);

router.get("/check", protectedRoute, (req, res) =>
  res.status(200).json(req.user)
);

module.exports = router;
