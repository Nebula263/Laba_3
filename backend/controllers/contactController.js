const { sanitizeText } = require("../lib/sanitize");
const { isBasicEmail } = require("../lib/validate");
const contactMessageModel = require("../models/contactMessage");

async function submit(req, res, next) {
  try {
    const name = sanitizeText(req.body.name, 255);
    const email = sanitizeText(req.body.email, 255);
    const message = sanitizeText(req.body.message, 2000);

    if (!name || !isBasicEmail(email) || !message) {
      return res.status(400).json({ error: "Заполните все поля формы" });
    }

    await contactMessageModel.create({ name, email, message });
    res.status(201).json({ ok: true });
  } catch (e) {
    next(e);
  }
}

module.exports = { submit };
