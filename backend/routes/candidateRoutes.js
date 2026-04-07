import express from "express";
import { submitAnswer } from "../controllers/candidateController.js";

const router = express.Router();

// POST → submit answers + get evaluation
router.post("/submit-answer", submitAnswer);

export default router;