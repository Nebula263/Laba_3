class Product {
  constructor({
    id,
    name,
    description,
    priceRub,
    categoryId,
    categorySlug = null,
    categoryTitle = null,
  }) {
    this.id = id;
    this.name = name;
    this.description = description;
    this.priceRub = priceRub;
    this.categoryId = categoryId;
    this.categorySlug = categorySlug;
    this.categoryTitle = categoryTitle;
  }

  static fromRecord(record) {
    if (!record) return null;
    return new Product({
      id: record.id,
      name: record.name,
      description: record.description,
      priceRub: record.priceRub,
      categoryId: record.categoryId,
      categorySlug: record.category?.slug,
      categoryTitle: record.category?.title,
    });
  }
}

module.exports = { Product };
