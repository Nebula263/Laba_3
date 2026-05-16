const { sanitizeText } = require("../lib/sanitize");
const { isPositiveInt, isNonNegativeInt } = require("../lib/validate");
const productModel = require("../models/product");

async function list(req, res, next) {
  try {
    const products = await productModel.findAll();
    res.json(products);
  } catch (e) {
    next(e);
  }
}

async function listCategories(req, res, next) {
  try {
    const categories = await productModel.findAllCategories();
    res.json(categories);
  } catch (e) {
    next(e);
  }
}

async function adminList(req, res, next) {
  try {
    const [products, categories] = await Promise.all([
      productModel.findAll(),
      productModel.findAllCategories(),
    ]);
    res.json({ products, categories });
  } catch (e) {
    next(e);
  }
}

async function create(req, res, next) {
  try {
    const name = sanitizeText(req.body.name, 255);
    const description = sanitizeText(req.body.description, 1000);
    const priceRub = Number(req.body.price_rub);
    const categoryId = Number(req.body.category_id);

    if (
      !name ||
      !description ||
      !isNonNegativeInt(priceRub) ||
      !isPositiveInt(categoryId)
    ) {
      return res.status(400).json({ error: "Некорректные данные" });
    }

    await productModel.create({ name, description, priceRub, categoryId });
    res.status(201).json({ ok: true });
  } catch (e) {
    next(e);
  }
}

async function update(req, res, next) {
  try {
    const id = Number(req.params.id);
    const name = sanitizeText(req.body.name, 255);
    const description = sanitizeText(req.body.description, 1000);
    const priceRub = Number(req.body.price_rub);
    const categoryId = Number(req.body.category_id);

    if (
      !isPositiveInt(id) ||
      !name ||
      !description ||
      !isNonNegativeInt(priceRub) ||
      !isPositiveInt(categoryId)
    ) {
      return res.status(400).json({ error: "Некорректные данные" });
    }

    await productModel.updateById(id, { name, description, priceRub, categoryId });
    res.json({ ok: true });
  } catch (e) {
    next(e);
  }
}

async function remove(req, res, next) {
  try {
    const id = Number(req.params.id);
    if (!isPositiveInt(id)) {
      return res.status(400).json({ error: "Некорректный id" });
    }

    await productModel.deleteById(id);
    res.json({ ok: true });
  } catch (e) {
    next(e);
  }
}

module.exports = { list, listCategories, adminList, create, update, remove };
