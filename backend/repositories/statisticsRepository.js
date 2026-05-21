class StatisticsRepository {
  constructor({ prisma }) {
    this.prisma = prisma;
  }

  async getAggregateStats() {
    const [productCount, categoryCount, consultationCount, contactCount] =
      await Promise.all([
        this.prisma.product.count(),
        this.prisma.category.count(),
        this.prisma.consultation.count(),
        this.prisma.contactMessage.count(),
      ]);

    const totalProductPrice = await this.prisma.product.aggregate({
      _sum: { priceRub: true },
    });

    return {
      products: productCount,
      categories: categoryCount,
      consultations: consultationCount,
      contacts: contactCount,
      totalInventoryValue: totalProductPrice._sum.priceRub || 0,
    };
  }

  async getCategoryStats() {
    const stats = await this.prisma.category.findMany({
      include: { _count: { select: { products: true } } },
      orderBy: { id: "asc" },
    });

    return stats.map((cat) => ({
      id: cat.id,
      title: cat.title,
      slug: cat.slug,
      productCount: cat._count.products,
    }));
  }

  async getPriceStats() {
    const stats = await this.prisma.product.groupBy({
      by: ["categoryId"],
      _count: true,
      _sum: { priceRub: true },
      _avg: { priceRub: true },
      _min: { priceRub: true },
      _max: { priceRub: true },
    });

    const categories = await this.prisma.category.findMany();
    const byId = Object.fromEntries(categories.map((c) => [c.id, c]));

    return stats.map((stat) => ({
      category: byId[stat.categoryId]?.title || "Unknown",
      count: stat._count,
      total: stat._sum.priceRub || 0,
      average: Math.round(stat._avg.priceRub || 0),
      min: stat._min.priceRub || 0,
      max: stat._max.priceRub || 0,
    }));
  }
}

module.exports = { StatisticsRepository };
