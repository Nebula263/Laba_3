const express = require("express");
const cors = require("cors");
const { getConfig } = require("./config");
const { createLogger } = require("./infrastructure/logger");
const { prisma } = require("./infrastructure/prisma");
const { securityHeaders } = require("./middlewares/securityHeaders");
const { createAuthMiddleware } = require("./middlewares/authJwt");
const { createAuthController } = require("./controllers/authController");
const { createCatalogController } = require("./controllers/catalogController");
const { createContactController } = require("./controllers/contactController");
const { createConsultationController } = require("./controllers/consultationController");
const { createStatisticsController } = require("./controllers/statisticsController");
const { AuthService } = require("./services/authService");
const { CatalogService } = require("./services/catalogService");
const { StatisticsService } = require("./services/statisticsService");
const { ContactService } = require("./services/contactService");
const { ConsultationService } = require("./services/consultationService");
const { ValidationService } = require("./services/validationService");
const { UserRepository } = require("./repositories/userRepository");
const { ProductRepository } = require("./repositories/productRepository");
const { ContactMessageRepository } = require("./repositories/contactMessageRepository");
const { ConsultationRepository } = require("./repositories/consultationRepository");
const { StatisticsRepository } = require("./repositories/statisticsRepository");
const { ErrorResponseDTO } = require("./dto");

const config = getConfig();
const logger = createLogger();

const userRepository = new UserRepository({ prisma });
const productRepository = new ProductRepository({ prisma });
const contactMessageRepository = new ContactMessageRepository({ prisma });
const consultationRepository = new ConsultationRepository({ prisma });
const statisticsRepository = new StatisticsRepository({ prisma });

const validationService = new ValidationService();
const authService = new AuthService({
  jwtConfig: config.jwt,
  userRepository,
  validationService,
});
const catalogService = new CatalogService({ productRepository, validationService });
const statisticsService = new StatisticsService({ statisticsRepository });
const contactService = new ContactService({ contactMessageRepository, validationService });
const consultationService = new ConsultationService({
  consultationRepository,
  validationService,
});

const { authenticate, authorize } = createAuthMiddleware({ authService });

const authController = createAuthController({ authService });
const catalogController = createCatalogController({ catalogService });
const contactController = createContactController({ contactService });
const consultationController = createConsultationController({ consultationService });
const statisticsController = createStatisticsController({ statisticsService });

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

app.get("/api/admin/products", authenticate, authorize(["admin"]), catalogController.adminList);
app.post("/api/admin/products", authenticate, authorize(["admin"]), catalogController.create);
app.put("/api/admin/products/:id", authenticate, authorize(["admin"]), catalogController.update);
app.delete("/api/admin/products/:id", authenticate, authorize(["admin"]), catalogController.remove);

app.get("/api/admin/statistics", authenticate, authorize(["admin"]), statisticsController.getStatistics);
app.get("/api/admin/category-stats", authenticate, authorize(["admin"]), statisticsController.getCategoryStats);
app.get("/api/admin/price-stats", authenticate, authorize(["admin"]), statisticsController.getPriceStats);

app.post("/api/consultations", consultationController.submit);
app.post("/api/contacts", contactController.submit);

app.use((err, req, res, next) => {
  logger.error(err);
  res.status(500).json(new ErrorResponseDTO("Ошибка сервера").toJSON());
});

app.listen(config.app.port, () => {
  logger.info(`API http://localhost:${config.app.port}`);
});
