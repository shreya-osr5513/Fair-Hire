import Candidate from "../models/candidate.js";
import Evaluation from "../models/evaluation.js";

import { evaluateAnswers } from "../services/evaluationService.js";
import { applyBiasGuard } from "../services/biasGuardService.js";
import { calculateScore } from "../services/scoringService.js";
import { createAuditLog } from "../services/auditService.js";
import { buildKnowledgeReport } from "../services/reportService.js";

export const submitAnswer = async (req, res) => {
  try {
    const { role, qa } = req.body;

    // ✅ VALIDATION
    if (!role || !qa || !Array.isArray(qa) || qa.length === 0) {
      return res.status(400).json({
        message: "Invalid input: role and QA required",
      });
    }

    // ✅ Extract answers only
    const answers = qa.map((item) => item.answer);

    const anonId = "CAND-" + Date.now();

    // ✅ Save candidate
    const candidate = await Candidate.create({
      role,
      answers,
      anonId,
    });

    // ✅ AI Evaluation (SAFE)
    const aiEvaluation = (await evaluateAnswers(role, qa)) || {};

    // ✅ Bias Guard (SAFE)
    const unbiasedEval = applyBiasGuard(aiEvaluation, answers);

    // ✅ Final Score
    const finalScore = calculateScore(unbiasedEval);

    // ✅ Save evaluation
    const evaluation = await Evaluation.create({
      candidateId: candidate._id,
      ...unbiasedEval,
      finalScore,
    });

    // ✅ Audit log
    await createAuditLog({
      candidateId: candidate._id,
      rawAnswers: qa,
      aiRaw: JSON.stringify(aiEvaluation),
      finalEvaluation: evaluation,
    });

    // ✅ Final clean report
    const report = buildKnowledgeReport(evaluation);

    res.status(200).json({
      message: "Knowledge evaluation complete",
      report,
    });

  } catch (error) {
    console.error("🔥 ERROR:", error);

    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};