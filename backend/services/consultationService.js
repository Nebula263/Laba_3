const { OkResponseDTO } = require("../dto");

class ConsultationService {
  constructor({ consultationRepository, validationService }) {
    this.consultationRepository = consultationRepository;
    this.validationService = validationService;
  }

  async submit(body) {
    const name = this.validationService.sanitizeText(body.name, 255);
    const phone = this.validationService.sanitizeText(body.phone, 64);
    const car = this.validationService.sanitizeText(body.car, 255);

    if (!name || !phone) {
      return { ok: false, status: 400, message: "Укажите имя и телефон" };
    }

    await this.consultationRepository.create({ name, phone, car });
    return { ok: true, dto: new OkResponseDTO() };
  }
}

module.exports = { ConsultationService };
