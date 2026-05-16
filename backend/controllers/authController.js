const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { sanitizeText } = require("../lib/sanitize");
const userModel = require("../models/user");

function createAuthController({ jwtConfig }) {
  async function login(req, res, next) {
    try {
      const username = sanitizeText(req.body.username, 64);
      const password = sanitizeText(req.body.password, 128);

      if (!username || !password) {
        return res.status(400).json({ error: "Укажите логин и пароль" });
      }

      const user = await userModel.findByUsername(username);
      if (!user) {
        return res.status(401).json({ error: "Неверный логин или пароль" });
      }

      const valid = await bcrypt.compare(password, user.passwordHash);
      if (!valid) {
        return res.status(401).json({ error: "Неверный логин или пароль" });
      }

      const token = jwt.sign(
        { sub: user.id, username: user.username, role: user.role },
        jwtConfig.secret,
        { expiresIn: jwtConfig.expiresIn }
      );

      res.json({ token, username: user.username, role: user.role });
    } catch (e) {
      next(e);
    }
  }

  return { login };
}

module.exports = { createAuthController };
