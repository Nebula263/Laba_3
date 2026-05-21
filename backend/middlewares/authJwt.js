const { ErrorResponseDTO } = require("../dto");

function createAuthMiddleware({ authService }) {
  function authenticate(req, res, next) {
    const header = req.headers.authorization;
    if (!header || !header.startsWith("Bearer ")) {
      return res
        .status(401)
        .json(new ErrorResponseDTO("Требуется авторизация").toJSON());
    }

    const token = header.slice(7);
    const payload = authService.verifyToken(token);
    if (!payload) {
      return res
        .status(401)
        .json(new ErrorResponseDTO("Недействительный токен").toJSON());
    }

    req.user = payload;
    next();
  }

  function authorize(allowedRoles = []) {
    return (req, res, next) => {
      if (!req.user) {
        return res
          .status(401)
          .json(new ErrorResponseDTO("Требуется авторизация").toJSON());
      }

      if (allowedRoles.length > 0 && !allowedRoles.includes(req.user.role)) {
        return res
          .status(403)
          .json(new ErrorResponseDTO("Недостаточно прав доступа").toJSON());
      }

      next();
    };
  }

  return { authenticate, authorize };
}

module.exports = { createAuthMiddleware };
