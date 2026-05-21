const { OkResponseDTO } = require("../dto");

class ContactService {
  constructor({ contactMessageRepository, validationService }) {
    this.contactMessageRepository = contactMessageRepository;
    this.validationService = validationService;
  }

  async submit(body) {
    const name = this.validationService.sanitizeText(body.name, 255);
    const email = this.validationService.sanitizeText(body.email, 255);
    const message = this.validationService.sanitizeText(body.message, 2000);

    if (!name || !this.validationService.isBasicEmail(email) || !message) {
      return { ok: false, status: 400, message: "Заполните все поля формы" };
    }

    await this.contactMessageRepository.create({ name, email, message });
    return { ok: true, dto: new OkResponseDTO() };
  }
}

module.exports = { ContactService };
