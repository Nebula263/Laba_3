const { ErrorResponseDTO } = require("../dto");

function createConsultationController({ consultationService }) {
  async function submit(req, res, next) {
    try {
      const result = await consultationService.submit(req.body);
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

module.exports = { createConsultationController };
