import Candidate from "../models/candidate.js";
import Evaluation from "../models/evaluation.js";

import { evaluateAnswers } from "../services/evaluationService.js";
import { applyBiasGuard } from "../services/biasGuardService.js";
import { calculateScore } from "../services/scoringService.js";
import { buildExplanation } from "../services/explainService.js";
import { createAuditLog } from "../services/auditService.js";

export const submitAnswer = async (req, res) => {
  try {
    const { role, answers } = req.body;

    if (!role || !answers || !Array.isArray(answers)) {
      // 8️⃣ Response
      res.status(200).json({
        message: "Evaluation complete",
        data: evaluation,
        explanation,

        // 🔥 ADD THIS (fairness highlight)
        fairness: {
          score: evaluation.fairnessScore,
          biasHandled: evaluation.biasAdjusted,
          note: "We actively reduce bias by focusing on technical depth instead of language fluency."
        }
      });
    }

    // 1️⃣ Save candidate
    const candidate = await Candidate.create({ role, answers });

    // 2️⃣ AI Evaluation
    const aiEvaluation = await evaluateAnswers(role, answers);

    // 3️⃣ Bias correction
    const unbiasedEval = applyBiasGuard(aiEvaluation, answers);

    // 4️⃣ Final score
    const finalScore = calculateScore(unbiasedEval);

    // 5️⃣ Explanation
    const explanation = buildExplanation(unbiasedEval, role);

    // 6️⃣ Save evaluation
    const evaluation = await Evaluation.create({
      candidateId: candidate._id,
      ...unbiasedEval,
      finalScore,
    });

    // 7️⃣ Audit log (VERY IMPORTANT)
    await createAuditLog({
      candidateId: candidate._id,
      rawAnswers: answers,
      aiRaw: JSON.stringify(aiEvaluation),
      finalEvaluation: evaluation,
    });

    // 8️⃣ Response
    res.status(200).json({
      message: "Evaluation complete",
      data: evaluation,
      explanation,
    });

  } catch (error) {
    console.error("🔥 ERROR:", error);
    res.status(500).json({ error: error.message });
  }
};