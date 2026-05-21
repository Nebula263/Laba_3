const { ErrorResponseDTO } = require("../dto");

function createCatalogController({ catalogService }) {
  async function list(req, res, next) {
    try {
      const dto = await catalogService.listProducts();
      res.json(dto.toJSON());
    } catch (e) {
      next(e);
    }
  }

  async function listCategories(req, res, next) {
    try {
      const dto = await catalogService.listCategories();
      res.json(dto.toJSON());
    } catch (e) {
      next(e);
    }
  }

  async function adminList(req, res, next) {
    try {
      const dto = await catalogService.getAdminData();
      res.json(dto.toJSON());
    } catch (e) {
      next(e);
    }
  }

  async function create(req, res, next) {
    try {
      const result = await catalogService.createProduct(req.body);
      if (!result.ok) {
        return res.status(result.status).json(new ErrorResponseDTO(result.message).toJSON());
      }
      res.status(201).json(result.dto.toJSON());
    } catch (e) {
      next(e);
    }
  }

  async function update(req, res, next) {
    try {
      const result = await catalogService.updateProduct(req.params.id, req.body);
      if (!result.ok) {
        return res.status(result.status).json(new ErrorResponseDTO(result.message).toJSON());
      }
      res.json(result.dto.toJSON());
    } catch (e) {
      next(e);
    }
  }

  async function remove(req, res, next) {
    try {
      const result = await catalogService.deleteProduct(req.params.id);
      if (!result.ok) {
        return res.status(result.status).json(new ErrorResponseDTO(result.message).toJSON());
      }
      res.json(result.dto.toJSON());
    } catch (e) {
      next(e);
    }
  }

  return { list, listCategories, adminList, create, update, remove };
}

module.exports = { createCatalogController };
