import { evaluateResume } from "../services/resumeEvaluationService.js";
import { applyBiasGuard } from "../services/biasGuardService.js";
import { parseResume } from "../services/resumeService.js";
import { buildResumeReport } from "../services/reportService.js";

export const evaluateResumeController = async (req, res) => {
  try {
    const { role } = req.body;

    if (!req.file) {
      return res.status(400).json({
        message: "Resume file is required",
      });
    }

    if (!role) {
      return res.status(400).json({
        message: "Role is required",
      });
    }

    // ✅ Parse
    const parsed = await parseResume(req.file.buffer);
    const resumeText = parsed.text;

    // ✅ Evaluate
    let evaluation = await evaluateResume(resumeText, role);

    // ✅ Bias fix
    evaluation = applyBiasGuard(evaluation, [resumeText]);

    // ✅ FINAL CLEAN REPORT (🔥 NEW)
    const report = buildResumeReport(evaluation, role);

    res.status(200).json({
      message: "Resume evaluation completed",
      report,   // 🔥 clean output
    });

  } catch (error) {
    console.error("🔥 Resume Eval Error:", error);
    res.status(500).json({ error: error.message });
  }
};