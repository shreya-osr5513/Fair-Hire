import express from "express";
import { getQuestions } from "../controllers/questionController.js";

const router = express.Router();

// POST → generate questions based on role
router.post("/generate-questions", getQuestions);

export default router;