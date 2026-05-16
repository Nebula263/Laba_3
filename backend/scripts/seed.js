const { seedDb } = require("../infrastructure/seed");
const { createLogger } = require("../infrastructure/logger");
const { prisma } = require("../infrastructure/prisma");

const logger = createLogger();

seedDb()
  .then(() => {
    logger.info("База данных заполнена");
    return prisma.$disconnect();
  })
  .catch((e) => {
    logger.error(e);
    prisma.$disconnect().finally(() => process.exit(1));
  });
