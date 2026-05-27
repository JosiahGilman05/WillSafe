const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/auth.routes");
const docRoutes = require("./routes/doc.routes");

const authMiddleware = require("./middleware/auth.middleware");

const app = express();

// middleware
app.use(
  cors({
    origin: "http://localhost:5173",
  })
);
app.use(express.json());

// routes
app.use("/api/auth", authRoutes);
app.use("/api", authMiddleware, docRoutes);

// health check
app.get("/api/health", (req, res) => {
  res.json({
    status: "Server is running",
  });
});

// protected route
app.get(
  "/api/protected",
  authMiddleware,
  (req, res) => {
    res.json({
      message: "Protected route accessed",
      user: req.user,
    });
  }
);

module.exports = app;