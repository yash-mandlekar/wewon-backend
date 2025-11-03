const express = require("express");
const dotenv = require("dotenv");
// const routes = require('./routes');
const cors = require("cors");
dotenv.config();
require("./config/db");
const app = express();
const port = process.env.PORT || 4000;

// Middleware
app.use(express.json());
app.use(cors());
// Routes
const AuthRoutes = require("./routes/auth");
app.use("/api/auth", AuthRoutes);

app.use("/", (req, res) => {
  return res.send("Welcome to the API");
});

// Start server
app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
