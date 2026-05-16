const { prisma } = require("../infrastructure/prisma");

function mapProduct(row) {
  return {
    id: row.id,
    name: row.name,
    description: row.description,
    price_rub: row.priceRub,
    category_id: row.categoryId,
    category: row.category.slug,
    category_title: row.category.title,
  };
}

async function findAll() {
  const rows = await prisma.product.findMany({
    include: { category: true },
    orderBy: { id: "asc" },
  });
  return rows.map(mapProduct);
}

async function findAllCategories() {
  return prisma.category.findMany({ orderBy: { id: "asc" } });
}

async function create({ name, description, priceRub, categoryId }) {
  await prisma.product.create({
    data: {
      name,
      description,
      priceRub,
      categoryId,
    },
  });
}

async function updateById(id, { name, description, priceRub, categoryId }) {
  await prisma.product.update({
    where: { id },
    data: {
      name,
      description,
      priceRub,
      categoryId,
    },
  });
}

async function deleteById(id) {
  await prisma.product.delete({ where: { id } });
}

module.exports = {
  findAll,
  findAllCategories,
  create,
  updateById,
  deleteById,
};
