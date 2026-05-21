class ErrorResponseDTO {
  constructor(message) {
    this.error = message;
  }

  toJSON() {
    return { error: this.error };
  }
}

class OkResponseDTO {
  toJSON() {
    return { ok: true };
  }
}

class LoginResponseDTO {
  constructor({ token, username, role }) {
    this.token = token;
    this.username = username;
    this.role = role;
  }

  toJSON() {
    return {
      token: this.token,
      username: this.username,
      role: this.role,
    };
  }
}

class ProductDTO {
  constructor(product) {
    this.id = product.id;
    this.name = product.name;
    this.description = product.description;
    this.price_rub = product.priceRub;
    this.category_id = product.categoryId;
    this.category = product.categorySlug;
    this.category_title = product.categoryTitle;
  }

  toJSON() {
    return {
      id: this.id,
      name: this.name,
      description: this.description,
      price_rub: this.price_rub,
      category_id: this.category_id,
      category: this.category,
      category_title: this.category_title,
    };
  }
}

class CategoryDTO {
  constructor(category) {
    this.id = category.id;
    this.slug = category.slug;
    this.title = category.title;
  }

  toJSON() {
    return {
      id: this.id,
      slug: this.slug,
      title: this.title,
    };
  }
}

class ProductListDTO {
  constructor(products) {
    this.products = products.map((p) => new ProductDTO(p));
  }

  toJSON() {
    return this.products.map((p) => p.toJSON());
  }
}

class CategoryListDTO {
  constructor(categories) {
    this.categories = categories.map((c) => new CategoryDTO(c));
  }

  toJSON() {
    return this.categories.map((c) => c.toJSON());
  }
}

class AdminDataDTO {
  constructor({ products, categories }) {
    this.products = products.map((p) => new ProductDTO(p));
    this.categories = categories.map((c) => new CategoryDTO(c));
  }

  toJSON() {
    return {
      products: this.products.map((p) => p.toJSON()),
      categories: this.categories.map((c) => c.toJSON()),
    };
  }
}

class AggregateStatsDTO {
  constructor({ products, categories, consultations, contacts, totalInventoryValue }) {
    this.products = products;
    this.categories = categories;
    this.consultations = consultations;
    this.contacts = contacts;
    this.totalInventoryValue = totalInventoryValue;
  }

  toJSON() {
    return {
      products: this.products,
      categories: this.categories,
      consultations: this.consultations,
      contacts: this.contacts,
      totalInventoryValue: this.totalInventoryValue,
    };
  }
}

class CategoryStatDTO {
  constructor({ id, title, slug, productCount }) {
    this.id = id;
    this.title = title;
    this.slug = slug;
    this.productCount = productCount;
  }

  toJSON() {
    return {
      id: this.id,
      title: this.title,
      slug: this.slug,
      productCount: this.productCount,
    };
  }
}

class CategoryStatsListDTO {
  constructor(items) {
    this.items = items.map((item) => new CategoryStatDTO(item));
  }

  toJSON() {
    return this.items.map((item) => item.toJSON());
  }
}

class PriceStatDTO {
  constructor({ category, count, total, average, min, max }) {
    this.category = category;
    this.count = count;
    this.total = total;
    this.average = average;
    this.min = min;
    this.max = max;
  }

  toJSON() {
    return {
      category: this.category,
      count: this.count,
      total: this.total,
      average: this.average,
      min: this.min,
      max: this.max,
    };
  }
}

class PriceStatsListDTO {
  constructor(items) {
    this.items = items.map((item) => new PriceStatDTO(item));
  }

  toJSON() {
    return this.items.map((item) => item.toJSON());
  }
}

module.exports = {
  ErrorResponseDTO,
  OkResponseDTO,
  LoginResponseDTO,
  ProductDTO,
  CategoryDTO,
  ProductListDTO,
  CategoryListDTO,
  AdminDataDTO,
  AggregateStatsDTO,
  CategoryStatsListDTO,
  PriceStatsListDTO,
};
