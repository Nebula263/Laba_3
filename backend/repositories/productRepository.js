const { Product } = require("../domain/Product");
const { Category } = require("../domain/Category");

class ProductRepository {
  constructor({ prisma }) {
    this.prisma = prisma;
  }

  async findAll() {
    const rows = await this.prisma.product.findMany({
      include: { category: true },
      orderBy: { id: "asc" },
    });
    return rows.map((row) => Product.fromRecord(row));
  }

  async findAllCategories() {
    const rows = await this.prisma.category.findMany({ orderBy: { id: "asc" } });
    return rows.map((row) => Category.fromRecord(row));
  }

  async create({ name, description, priceRub, categoryId }) {
    await this.prisma.product.create({
      data: { name, description, priceRub, categoryId },
    });
  }

  async updateById(id, { name, description, priceRub, categoryId }) {
    await this.prisma.product.update({
      where: { id },
      data: { name, description, priceRub, categoryId },
    });
  }

  async deleteById(id) {
    await this.prisma.product.delete({ where: { id } });
  }
}

module.exports = { ProductRepository };
