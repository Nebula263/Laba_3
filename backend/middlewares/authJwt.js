const jwt = require("jsonwebtoken");
const { getConfig } = require("../config");

function createAuthMiddleware() {
  const { jwt: jwtConfig } = getConfig();

  function authenticate(req, res, next) {
    const header = req.headers.authorization;
    if (!header || !header.startsWith("Bearer ")) {
      return res.status(401).json({ error: "Требуется авторизация" });
    }

    const token = header.slice(7);
    try {
      req.user = jwt.verify(token, jwtConfig.secret);
      next();
    } catch {
      return res.status(401).json({ error: "Недействительный токен" });
    }
  }

  function authorize(allowedRoles = []) {
    return (req, res, next) => {
      if (!req.user) {
        return res.status(401).json({ error: "Требуется авторизация" });
      }

      if (allowedRoles.length > 0 && !allowedRoles.includes(req.user.role)) {
        return res.status(403).json({ error: "Недостаточно прав доступа" });
      }

      next();
    };
  }

  return { authenticate, authorize };
}

module.exports = { createAuthMiddleware };
