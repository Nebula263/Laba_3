const {
  ProductListDTO,
  CategoryListDTO,
  AdminDataDTO,
  OkResponseDTO,
} = require("../dto");

class CatalogService {
  constructor({ productRepository, validationService }) {
    this.productRepository = productRepository;
    this.validationService = validationService;
  }

  async listProducts() {
    const products = await this.productRepository.findAll();
    return new ProductListDTO(products);
  }

  async listCategories() {
    const categories = await this.productRepository.findAllCategories();
    return new CategoryListDTO(categories);
  }

  async getAdminData() {
    const [products, categories] = await Promise.all([
      this.productRepository.findAll(),
      this.productRepository.findAllCategories(),
    ]);
    return new AdminDataDTO({ products, categories });
  }

  parseProductInput(body) {
    const name = this.validationService.sanitizeText(body.name, 255);
    const description = this.validationService.sanitizeText(body.description, 1000);
    const priceRub = Number(body.price_rub);
    const categoryId = Number(body.category_id);
    return { name, description, priceRub, categoryId };
  }

  validateProductInput({ name, description, priceRub, categoryId }) {
    return (
      Boolean(name) &&
      Boolean(description) &&
      this.validationService.isNonNegativeInt(priceRub) &&
      this.validationService.isPositiveInt(categoryId)
    );
  }

  async createProduct(body) {
    const input = this.parseProductInput(body);
    if (!this.validateProductInput(input)) {
      return { ok: false, status: 400, message: "Некорректные данные" };
    }

    await this.productRepository.create(input);
    return { ok: true, dto: new OkResponseDTO() };
  }

  async updateProduct(id, body) {
    const productId = Number(id);
    const input = this.parseProductInput(body);

    if (
      !this.validationService.isPositiveInt(productId) ||
      !this.validateProductInput(input)
    ) {
      return { ok: false, status: 400, message: "Некорректные данные" };
    }

    await this.productRepository.updateById(productId, input);
    return { ok: true, dto: new OkResponseDTO() };
  }

  async deleteProduct(id) {
    const productId = Number(id);
    if (!this.validationService.isPositiveInt(productId)) {
      return { ok: false, status: 400, message: "Некорректный id" };
    }

    await this.productRepository.deleteById(productId);
    return { ok: true, dto: new OkResponseDTO() };
  }
}

module.exports = { CatalogService };
