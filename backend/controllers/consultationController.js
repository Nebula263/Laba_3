const { sanitizeText } = require("../lib/sanitize");
const consultationModel = require("../models/consultation");

async function submit(req, res, next) {
  try {
    const name = sanitizeText(req.body.name, 255);
    const phone = sanitizeText(req.body.phone, 64);
    const car = sanitizeText(req.body.car, 255);

    if (!name || !phone) {
      return res.status(400).json({ error: "Укажите имя и телефон" });
    }

    await consultationModel.create({ name, phone, car });
    res.status(201).json({ ok: true });
  } catch (e) {
    next(e);
  }
}

module.exports = { submit };
