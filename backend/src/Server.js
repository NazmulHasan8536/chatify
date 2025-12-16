require("dotenv").config(); // MUST be first line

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
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
