const ENV = require("./lib/env.js");
const express = require("express");
const connectDB = require("./config/db");
const CentralRoutes = require("../src/routes/CentralRoutes");
const cookieParser = require("cookie-parser");

const app = express();

// ✅ DB Connect
connectDB();

// ✅ Middlewares (order matters)
app.use(express.json());
app.use(cookieParser()); // MUST be called

// ✅ Test route
app.get("/", (req, res) => {
  res.send("Server is running");
});

// ✅ API Routes
app.use("/api", CentralRoutes);

const PORT = ENV.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
