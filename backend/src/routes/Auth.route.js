const express = require("express");
const { signup } = require("../controllers/auth.controllers.js");

const router = express.Router();

router.post("/signup", signup);

router.get("/login", (req, res) => {
  res.send("Login Route");
});

router.get("/logout", (req, res) => {
  res.send("Logout Route");
});

module.exports = router;
