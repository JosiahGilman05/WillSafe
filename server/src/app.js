const express = require("express");
const cors = require("cors");

const authRoutes = require("./auth/auth.routes");
const docRoutes = require("./docs/doc.routes");
const attyRoutes = require("./memberships/atty/atty.routes");
const firmRoutes = require("./memberships/firm/firm.routes");
const searchRoutes = require("./searches/search.routes");
const notifRoutes = require("./notifications/notification.routes");

const authMiddleware = require("./shared/middleware/auth.middleware");
const holderMiddleware = require("./shared/middleware/holder.middleware");
const roleMiddleware = require("./shared/middleware/role.middleware");
const errorMiddleware = require("./shared/middleware/error.middleware");

const app = express();

// security and request parsing
app.use(
  cors({
    origin: "http://localhost:5173",
  })
);
app.use(express.json());

// routes and route-specific middleware
app.use("/api/auth", authRoutes);

app.use(
  "/api/doc",
  authMiddleware,
  holderMiddleware,
  docRoutes
);

app.use(
  "/api/membership/attorney",
  authMiddleware,
  roleMiddleware(["attorney"]),
  attyRoutes
);

app.use(
  "/api/membership/firm",
  authMiddleware,
  roleMiddleware(["firm"]),
  firmRoutes
);

app.use(
  "/api/search",
  searchRoutes
);

app.use(
  "/api/notification",
  authMiddleware,
  notifRoutes
);

// health check
app.get("/api/health", (req, res) => {
  res.json({
    status: "Server is running",
  });
});

// global error middleware
app.use(errorMiddleware);

module.exports = app;