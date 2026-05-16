const { execSync } = require("child_process");
const { seedDb } = require("../infrastructure/seed");
const { createLogger } = require("../infrastructure/logger");

const logger = createLogger();

function run(command) {
  execSync(command, { stdio: "inherit" });
}

async function migrate() {
  try {
    run("npx prisma migrate deploy");
  } catch {
    logger.info("Существующая БД: применяем baseline для начальной миграции");
    run("npx prisma migrate resolve --applied 20260515120000_init");
    run("npx prisma migrate deploy");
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
