const { ErrorResponseDTO } = require("../dto");

function createContactController({ contactService }) {
  async function submit(req, res, next) {
    try {
      const result = await contactService.submit(req.body);
      if (!result.ok) {
        return res.status(result.status).json(new ErrorResponseDTO(result.message).toJSON());
      }
      res.status(201).json(result.dto.toJSON());
    } catch (e) {
      next(e);
    }
  }

  return { submit };
}

module.exports = { createContactController };
