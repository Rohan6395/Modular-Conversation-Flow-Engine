const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function main() {
  console.log("Seeding database...");

  await prisma.userHistory.deleteMany();
  await prisma.option.deleteMany();
  await prisma.question.deleteMany();
  await prisma.userState.deleteMany();
  await prisma.module.deleteMany();

  const introModule = await prisma.module.create({
    data: {
      name: "Intro Module",
    },
  });

  const advancedModule = await prisma.module.create({
    data: {
      name: "Advanced Module",
    },
  });

  const q1 = await prisma.question.create({
    data: {
      text: "Welcome! Are you ready to begin?",
      moduleId: introModule.id,
      isCheckpoint: false,
    },
  });

  const q2 = await prisma.question.create({
    data: {
      text: "Checkpoint: Do you want to continue to the advanced module?",
      moduleId: introModule.id,
      isCheckpoint: true,
    },
  });

  const q3 = await prisma.question.create({
    data: {
      text: "Advanced question: Choose your preferred feature.",
      moduleId: advancedModule.id,
      isCheckpoint: false,
    },
  });

  await prisma.option.create({
    data: {
      text: "Yes, continue",
      questionId: q1.id,
      nextQuestionId: q2.id,
    },
  });

  await prisma.option.create({
    data: {
      text: "No, stop here",
      questionId: q1.id,
    },
  });

  await prisma.option.create({
    data: {
      text: "Switch to advanced module",
      questionId: q2.id,
      nextModuleId: advancedModule.id,
    },
  });

  await prisma.option.create({
    data: {
      text: "Stay in intro module",
      questionId: q2.id,
    },
  });

  await prisma.option.create({
    data: {
      text: "Pick feature A",
      questionId: q3.id,
    },
  });

  await prisma.option.create({
    data: {
      text: "Pick feature B",
      questionId: q3.id,
    },
  });

  await prisma.userState.create({
    data: {
      userId: "user-1",
      currentModuleId: introModule.id,
      currentQuestionId: q1.id,
    },
  });

  console.log("Database seeded successfully.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
