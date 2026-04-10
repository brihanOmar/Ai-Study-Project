// Main backend entry point.
// Responsibilities:
    // start Express server
    // connect to database
    // load routes
    // configure middleware
// Example tasks:
    // connect MongoDB
    // initialize Express
    // load routes
    // start server


const express = require("express");
const cors = require("cors");

const app = express();
const port = 4000;

// Middleware
app.use(cors());
app.use(express.json());

// Test route
app.get("/", (req, res) => {
  res.send("Server is running successfully 🚀");
});

// Start server
app.listen(port, () => {
  console.log("Server is starting...");
  console.log(`Server is running on http://localhost:${port}`);
});