const { prisma } = require("../infrastructure/prisma");

async function create({ name, email, message }) {
  await prisma.contactMessage.create({
    data: { name, email, message },
  });
}

module.exports = { create };
