// CORE LOGIC WILL LIVE HERE

const prisma = require("../utils/prisma");

async function startModule({ userId, moduleId }) {
  const firstQuestion = await prisma.question.findFirst({
    where: { moduleId },
    orderBy: { id: "asc" },
  });

  if (!firstQuestion) {
    throw new Error("Module not found or contains no questions");
  }

  return prisma.userState.upsert({
    where: { userId },
    update: {
      currentModuleId: moduleId,
      currentQuestionId: firstQuestion.id,
    },
    create: {
      userId,
      currentModuleId: moduleId,
      currentQuestionId: firstQuestion.id,
    },
  });
}

async function getCurrentQuestion({ userId }) {
  const userState = await prisma.userState.findUnique({
    where: { userId },
    include: {
      currentQuestion: {
        include: {
          options: true,
        },
      },
    },
  });

  if (!userState || !userState.currentQuestion) {
    throw new Error("No active question found for user");
  }

  return {
    userStateId: userState.id,
    currentModuleId: userState.currentModuleId,
    question: userState.currentQuestion,
  };
}

async function answerQuestion({ userId, optionId, answerText }) {
  // 1. Validate optionId
  const option = await prisma.option.findUnique({ where: { id: optionId } });
  if (!option) {
    throw new Error("Option not found");
  }

  // Defensive check: missing nextQuestionId and nextModuleId
  if (!option.nextQuestionId && !option.nextModuleId) {
    throw new Error("Option has no valid next step");
  }

  // Get userState
  const userState = await prisma.userState.findUnique({ where: { userId } });
  if (!userState) {
    throw new Error("User state not found");
  }

  // Check if option belongs to current question
  if (userState.currentQuestionId !== option.questionId) {
    throw new Error("Option does not belong to the current question");
  }

  // 2. Save answer in UserHistory
  await prisma.userHistory.create({
    data: {
      userStateId: userState.id,
      questionId: option.questionId,
      optionId,
      answerText,
    },
  });

  // 3. Check if question is checkpoint
  const question = await prisma.question.findUnique({ where: { id: option.questionId } });
  const isCheckpoint = question.isCheckpoint;

  // 4. Determine next state based on checkpoint behavior
  let nextQuestionId = null;
  let nextModuleId = userState.currentModuleId;

  if (isCheckpoint) {
    // After checkpoint, previous answers in same module should not affect flow
    // So, only switch to next module if specified, otherwise complete the module
    if (option.nextModuleId) {
      const checkpointNextQuestion = await prisma.question.findFirst({
        where: { moduleId: option.nextModuleId },
        orderBy: { id: "asc" },
      });
      if (!checkpointNextQuestion) {
        throw new Error("Next module has no questions");
      }
      nextQuestionId = checkpointNextQuestion.id;
      nextModuleId = option.nextModuleId;
    } else {
      // No next module, complete the current module
      nextQuestionId = null;
      nextModuleId = userState.currentModuleId;
    }
  } else {
    // 5. If option has nextQuestionId → go to next question
    // 6. If option has nextModuleId → switch module
    if (option.nextQuestionId) {
      const regularNextQuestion = await prisma.question.findUnique({ where: { id: option.nextQuestionId } });
      if (!regularNextQuestion) {
        throw new Error("Next question not found");
      }
      nextQuestionId = regularNextQuestion.id;
      nextModuleId = regularNextQuestion.moduleId;
    } else if (option.nextModuleId) {
      const regularNextQuestion = await prisma.question.findFirst({
        where: { moduleId: option.nextModuleId },
        orderBy: { id: "asc" },
      });
      if (!regularNextQuestion) {
        throw new Error("Next module has no questions");
      }
      nextQuestionId = regularNextQuestion.id;
      nextModuleId = option.nextModuleId;
    }
  }

  // 7. Update UserState
  await prisma.userState.update({
    where: { userId },
    data: {
      currentModuleId: nextModuleId,
      currentQuestionId: nextQuestionId,
    },
  });

  // 8. Handle invalid cases - validations done above

  if (!nextQuestionId) {
    return { completed: true, isCheckpoint };
  }

  const nextQuestion = await prisma.question.findUnique({
    where: { id: nextQuestionId },
    include: {
      options: true,
    },
  });

  return { ...nextQuestion, isCheckpoint };
}

async function resumeFlow({ userId, questionId }) {
  const userState = await prisma.userState.findUnique({ where: { userId } });
  if (!userState) {
    throw new Error("User state not found");
  }

  let targetQuestionId = questionId;
  if (userState.currentQuestionId && userState.currentQuestionId !== questionId) {
    // Return latest valid question instead
    targetQuestionId = userState.currentQuestionId;
  }

  const question = await prisma.question.findUnique({
    where: { id: targetQuestionId },
    include: {
      options: true,
    },
  });

  if (!question) {
    throw new Error("Question not found");
  }

  return question;
}

module.exports = {
  startModule,
  getCurrentQuestion,
  answerQuestion,
  resumeFlow,
};