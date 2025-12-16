const ENV = require("./lib/env.js");

const express = require("express");
const connectDB = require("./config/db");
const CentralRoutes = require("../src/routes/CentralRoutes");

const app = express();

connectDB();

app.get("/", (req, res) => {
  res.send("Server is running");
});

app.use(express.json());
app.use("/api", CentralRoutes);
const PORT = ENV.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
