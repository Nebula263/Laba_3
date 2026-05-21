const { User } = require("../domain/User");

class UserRepository {
  constructor({ prisma }) {
    this.prisma = prisma;
  }

  async findByUsername(username) {
    const record = await this.prisma.user.findUnique({ where: { username } });
    return User.fromRecord(record);
  }

  async create({ username, passwordHash, role = "user" }) {
    const record = await this.prisma.user.create({
      data: { username, passwordHash, role },
    });
    return User.fromRecord(record);
  }
}

module.exports = { UserRepository };
