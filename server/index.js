
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Home API
app.get("/", (req, res) => {
  res.send("SheRise Backend is Running!");
});

// Scholarship Application API
app.post("/api/scholarship", (req, res) => {
  const application = req.body;

  console.log("New Scholarship Application:", application);

  res.status(201).json({
    message: "Scholarship application received successfully!",
    data: application
  });
});

// Chatbot API - temporary test
app.post("/api/chat", (req, res) => {
  const { message } = req.body;

  console.log("User Message:", message);

  res.json({
    reply: "Welcome to SheRise! Your message is: " + message
  });
});

// Start Server
const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});

