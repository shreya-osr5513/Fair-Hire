import { generateQuestions } from "../services/questionService.js";

export const getQuestions = async (req, res) => {
  try {
    const { role } = req.body;

    if (!role) {
      return res.status(400).json({ message: "Role is required" });
    }

    const questions = await generateQuestions(role);

    res.status(200).json({
      message: "Questions generated",
      data: questions,
    });

  } catch (error) {
    console.error("🔥 ERROR:", error);
    res.status(500).json({ error: error.message });
  }
};