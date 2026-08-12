const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Test route
app.get("/", (req, res) => {
    res.json({
        message: "FormCraft Backend is running successfully!"
    });
});

// Test response route
app.post("/api/responses", (req, res) => {

    console.log("New response received:");
    console.log(req.body);

    res.json({
        success: true,
        message: "Response received successfully!",
        data: req.body
    });

});

// Start server
app.listen(PORT, () => {

    console.log(
        `FormCraft server running at http://localhost:${PORT}`
    );

});