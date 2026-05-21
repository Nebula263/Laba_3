class ConsultationRepository {
  constructor({ prisma }) {
    this.prisma = prisma;
  }

  async create({ name, phone, car }) {
    await this.prisma.consultation.create({
      data: { name, phone, car: car || null },
    });
  }
}

module.exports = { ConsultationRepository };
