const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const rateLimit = require("express-rate-limit");
const config = require("./config/env");
const routes = require("./routes/employee.routes");
const { errorHandler, notFoundHandler } = require('./middleware/error.middleware');
const logger = require("./utils/logger");

const app = express();


app.use(cors());

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: {
    error: {
      message: "Too many requests from this IP, please try again later",
      status: 429,
    },
  },
});

app.use(limiter);

if (config.NODE_ENV !== "test") {
  app.use(
    morgan("combined", {
      stream: { write: (message) => logger.info(message.trim()) },
    })
  );
}

app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));


// Health check
app.get("/health", (req, res) => {
  res.status(200).json({
    status: "OK",
    message: "Server is running",
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
  });
});


// API routes
app.use("/api/v1/employee", routes);

app.use(notFoundHandler);
app.use(errorHandler);

module.exports = app;
