const express = require("express");

const notFound = require("./middleware/notFound");
const errorHandler = require("./middleware/errorHandler");

const app = express();

app.use(express.json());

app.get("/health", (_req, res) => {
    res.json(
        {
            status: "ok",
            uptime: process.uptime(),
            timestamp: new Date().toISOString()
        }
    );
})
// Handle unknown routes
app.use(notFound);

// Handle all errors
app.use(errorHandler);

module.exports = app;
