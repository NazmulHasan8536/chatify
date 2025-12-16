const express = require("express");
const app = express();

// all import file will be here
const AuthRoutes = require("./Auth.route");
const MessagesRoutes = require("./Messages.route");

app.use("/auth", AuthRoutes);
app.use("/messages", MessagesRoutes);

module.exports = app;
 