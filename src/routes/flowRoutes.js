const express = require("express");
const router = express.Router();
const flowController = require("../controllers/flowController");

// Start module
router.post("/start", flowController.startModule);

// Get current question
router.get("/current/:userId", flowController.getCurrentQuestion);

// Answer question
router.post("/answer", flowController.answerQuestion);

// Resume flow
router.get("/resume", flowController.resumeFlow);

module.exports = router;