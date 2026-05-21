const { prisma } = require("./prisma");
const { UserRepository } = require("../repositories/userRepository");
const { AuthService } = require("../services/authService");
const { ValidationService } = require("../services/validationService");
const { getConfig } = require("../config");

const userRepository = new UserRepository({ prisma });
const authService = new AuthService({
  jwtConfig: getConfig().jwt,
  userRepository,
  validationService: new ValidationService(),
});

async function seedDb() {
  await prisma.category.createMany({
    data: [
      { slug: "headunit", title: "Магнитолы" },
      { slug: "speaker", title: "Акустика" },
      { slug: "amp", title: "Усилители" },
    ],
    skipDuplicates: true,
  });

  const productCount = await prisma.product.count();
  if (productCount === 0) {
    const categories = await prisma.category.findMany();
    const bySlug = Object.fromEntries(categories.map((c) => [c.slug, c.id]));

    await prisma.product.createMany({
      data: [
        {
          name: "Pioneer AVH-Z7200",
          description:
            "Мультимедийная магнитола с поддержкой Apple CarPlay и Android Auto.",
          priceRub: 32900,
          categoryId: bySlug.headunit,
        },
        {
          name: "Hertz DSK 165.3",
          description:
            "Комплект компонентной акустики 16,5 см с чистым и детальным звучанием.",
          priceRub: 11500,
          categoryId: bySlug.speaker,
        },
        {
          name: "Alpine MRV-V500",
          description: "Пятиканальный усилитель мощности для комплексных аудиосистем.",
          priceRub: 24900,
          categoryId: bySlug.amp,
        },
        {
          name: "JBL Stage A3001",
          description: "Сабвуферный динамик с мощным и глубоким басом.",
          priceRub: 9900,
          categoryId: bySlug.speaker,
        },
      ],
    });
  }

  const adminUsername = process.env.ADMIN_USERNAME || "admin";
  const adminPassword = process.env.ADMIN_PASSWORD || "admin123";
  const existingAdmin = await userRepository.findByUsername(adminUsername);

  if (!existingAdmin) {
    const passwordHash = await authService.hashPassword(adminPassword);
    await userRepository.create({ username: adminUsername, passwordHash, role: "admin" });
  }
}

module.exports = { seedDb };
