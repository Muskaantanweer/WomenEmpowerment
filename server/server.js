
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// Test API
app.get("/", (req, res) => {
    res.send("Women Empowerment Backend is Running!");
});

// POST API
app.post("/api/scholarship", (req, res) => {
    const application = req.body;

    console.log("New Scholarship Application:", application);

    res.status(201).json({
        message: "Scholarship application received successfully!",
        data: application
    });
});

const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
