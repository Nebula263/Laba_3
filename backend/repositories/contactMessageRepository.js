class ContactMessageRepository {
  constructor({ prisma }) {
    this.prisma = prisma;
  }

  async create({ name, email, message }) {
    await this.prisma.contactMessage.create({
      data: { name, email, message },
    });
  }
}

module.exports = { ContactMessageRepository };
