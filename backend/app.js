const express = require("express");
const cors = require("cors");
const { getConfig } = require("./config");
const { createLogger } = require("./infrastructure/logger");
const { securityHeaders } = require("./middlewares/securityHeaders");
const { createAuthMiddleware } = require("./middlewares/authJwt");
const catalogController = require("./controllers/catalogController");
const contactController = require("./controllers/contactController");
const consultationController = require("./controllers/consultationController");
const statisticsController = require("./controllers/statisticsController");
const { createAuthController } = require("./controllers/authController");

const config = getConfig();
const logger = createLogger();
const { authenticate, authorize } = createAuthMiddleware();
const authController = createAuthController({ jwtConfig: config.jwt });

const app = express();

app.use(cors({ origin: config.app.corsOrigin }));
app.use(securityHeaders);
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

app.post("/api/auth/login", authController.login);

app.get("/api/products", catalogController.list);
app.get("/api/categories", catalogController.listCategories);

// Защищённые админ эндпоинты (только для роли admin)
app.get("/api/admin/products", authenticate, authorize(["admin"]), catalogController.adminList);
app.post("/api/admin/products", authenticate, authorize(["admin"]), catalogController.create);
app.put("/api/admin/products/:id", authenticate, authorize(["admin"]), catalogController.update);
app.delete("/api/admin/products/:id", authenticate, authorize(["admin"]), catalogController.remove);

// Защищённые эндпоинты статистики (только для роли admin)
app.get("/api/admin/statistics", authenticate, authorize(["admin"]), statisticsController.getStatistics);
app.get("/api/admin/category-stats", authenticate, authorize(["admin"]), statisticsController.getCategoryStats);
app.get("/api/admin/price-stats", authenticate, authorize(["admin"]), statisticsController.getPriceStats);

app.post("/api/consultations", consultationController.submit);
app.post("/api/contacts", contactController.submit);

app.use((err, req, res, next) => {
  logger.error(err);
  res.status(500).json({ error: "Ошибка сервера" });
});

app.listen(config.app.port, () => {
  logger.info(`API http://localhost:${config.app.port}`);
});
