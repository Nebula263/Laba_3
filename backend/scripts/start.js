const { execSync } = require("child_process");
const path = require("path");
const { seedDb } = require("../infrastructure/seed");
const { createLogger } = require("../infrastructure/logger");

const logger = createLogger();
const prismaCli = path.join(__dirname, "..", "node_modules", "prisma", "build", "index.js");

function runPrisma(args) {
  execSync(`node "${prismaCli}" ${args}`, { stdio: "inherit" });
}

async function migrate() {
  try {
    runPrisma("migrate deploy");
  } catch {
    logger.info("Существующая БД: применяем baseline для начальной миграции");
    runPrisma("migrate resolve --applied 20260515120000_init");
    runPrisma("migrate deploy");
  }
}

async function main() {
  await migrate();
  await seedDb();
  logger.info("Миграции и seed выполнены, запуск API");
  require("../app");
}

main().catch((e) => {
  logger.error(e);
  process.exit(1);
});
