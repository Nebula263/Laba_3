const { prisma } = require("../infrastructure/prisma");

async function create({ name, phone, car }) {
  await prisma.consultation.create({
    data: { name, phone, car: car || null },
  });
}

module.exports = { create };
