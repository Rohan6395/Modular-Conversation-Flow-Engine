const flowService = require("../services/flowServices");

exports.startModule = async (req, res) => {
  try {
    const { userId, moduleId } = req.body || {};

    if (!userId) {
      return res.status(400).json({ error: "userId is required" });
    }
    if (!moduleId) {
      return res.status(400).json({ error: "moduleId is required" });
    }

    const userState = await flowService.startModule({ userId, moduleId });
    res.json(userState);
  } catch (err) {
    const status = /not found|no active question|no questions/i.test(err.message) ? 404 : 500;
    res.status(status).json({ error: err.message });
  }
};

exports.getCurrentQuestion = async (req, res) => {
  try {
    const { userId } = req.params;

    if (!userId) {
      return res.status(400).json({ error: "userId is required" });
    }

    const response = await flowService.getCurrentQuestion({ userId });
    res.json(response);
  } catch (err) {
    const status = /not found|no active question/i.test(err.message) ? 404 : 500;
    res.status(status).json({ error: err.message });
  }
};

exports.answerQuestion = async (req, res) => {
  try {
    const { userId, optionId, answerText } = req.body || {};

    if (!userId) {
      return res.status(400).json({ error: "userId is required" });
    }
    if (!optionId) {
      return res.status(400).json({ error: "optionId is required" });
    }

    const result = await flowService.answerQuestion({ userId, optionId, answerText });
    res.json(result);
  } catch (err) {
    const status = /not found|invalid|mismatch/i.test(err.message) ? 404 : 500;
    res.status(status).json({ error: err.message });
  }
};

exports.resumeFlow = async (req, res) => {
  try {
    const { userId, questionId } = req.query;

    if (!userId) {
      return res.status(400).json({ error: "userId is required" });
    }

    if (!questionId) {
      return res.status(400).json({ error: "questionId is required" });
    }

    const question = await flowService.resumeFlow({ userId, questionId });
    res.json(question);
  } catch (err) {
    const status = /not found/i.test(err.message) ? 404 : 500;
    res.status(status).json({ error: err.message });
  }
};