const { prisma } = require("../infrastructure/prisma");

async function findByUsername(username) {
  return prisma.user.findUnique({ where: { username } });
}

async function create({ username, passwordHash, role = "user" }) {
  return prisma.user.create({
    data: { username, passwordHash, role },
  });
}

async function findById(id) {
  return prisma.user.findUnique({ where: { id } });
}

module.exports = { findByUsername, findById, create };
