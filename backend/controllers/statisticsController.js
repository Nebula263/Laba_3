const productModel = require("../models/product");
const { prisma } = require("../infrastructure/prisma");

async function getStatistics(req, res, next) {
  try {
    const [productCount, categoryCount, consultationCount, contactCount] =
      await Promise.all([
        prisma.product.count(),
        prisma.category.count(),
        prisma.consultation.count(),
        prisma.contactMessage.count(),
      ]);

    const totalProductPrice = await prisma.product.aggregate({
      _sum: { priceRub: true },
    });

    res.json({
      products: productCount,
      categories: categoryCount,
      consultations: consultationCount,
      contacts: contactCount,
      totalInventoryValue: totalProductPrice._sum.priceRub || 0,
    });
  } catch (e) {
    next(e);
  }
}

async function getCategoryStats(req, res, next) {
  try {
    const stats = await prisma.category.findMany({
      include: {
        _count: { select: { products: true } },
      },
      orderBy: { id: "asc" },
    });

    const categoryStats = stats.map((cat) => ({
      id: cat.id,
      title: cat.title,
      slug: cat.slug,
      productCount: cat._count.products,
    }));

    res.json(categoryStats);
  } catch (e) {
    next(e);
  }
}

async function getPriceStats(req, res, next) {
  try {
    const stats = await prisma.product.groupBy({
      by: ["categoryId"],
      _count: true,
      _sum: { priceRub: true },
      _avg: { priceRub: true },
      _min: { priceRub: true },
      _max: { priceRub: true },
    });

    const categories = await prisma.category.findMany();
    const byId = Object.fromEntries(categories.map((c) => [c.id, c]));

    const priceStats = stats.map((stat) => ({
      category: byId[stat.categoryId]?.title || "Unknown",
      count: stat._count,
      total: stat._sum.priceRub || 0,
      average: Math.round(stat._avg.priceRub || 0),
      min: stat._min.priceRub || 0,
      max: stat._max.priceRub || 0,
    }));

    res.json(priceStats);
  } catch (e) {
    next(e);
  }
}

module.exports = { getStatistics, getCategoryStats, getPriceStats };
