const { ErrorResponseDTO } = require("../dto");

function createAuthController({ authService }) {
  async function login(req, res, next) {
    try {
      const result = await authService.login(req.body.username, req.body.password);
      if (!result.ok) {
        return res.status(result.status).json(new ErrorResponseDTO(result.message).toJSON());
      }
      res.json(result.dto.toJSON());
    } catch (e) {
      next(e);
    }
  }

  return { login };
}

module.exports = { createAuthController };
