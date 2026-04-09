import { generateQuestions } from "../services/questionService.js";

export const getQuestions = async (req, res) => {
  try {
    let { role } = req.body;

    // ✅ 1. VALIDATION (STRONGER)
    if (!role || typeof role !== "string" || role.trim() === "") {
      return res.status(400).json({
        message: "Role is required and must be a valid string",
      });
    }

    // ✅ 2. NORMALIZE ROLE (important for consistency)
    role = role.trim();

    // ✅ 3. GENERATE QUESTIONS
    const result = await generateQuestions(role);

    // safety check (AI kabhi weird output de sakta hai)
    if (!result || !result.questions) {
      return res.status(500).json({
        message: "Failed to generate valid questions",
      });
    }

    // ✅ 4. RESPONSE (CONSISTENT FORMAT)
    res.status(200).json({
  message: "Questions generated successfully",

  data: result.questions.map((q, i) => ({
    id: i + 1,
    question: q
  }))
});

  } catch (error) {
    console.error("🔥 ERROR:", error);

    res.status(500).json({
      message: "Error generating questions",
      error: error.message,
    });
  }
};