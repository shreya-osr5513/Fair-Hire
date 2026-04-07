import Evaluation from "../models/evaluation.js";

export const getDashboardStats = async (req, res) => {
  try {
    const total = await Evaluation.countDocuments();

    const selected = await Evaluation.countDocuments({
      decision: "Selected",
    });

    const rejected = await Evaluation.countDocuments({
      decision: "Rejected",
    });

    const avgScoreData = await Evaluation.aggregate([
  {
    $group: {
      _id: null,
      avgScore: { $avg: "$finalScore" },
      avgFairness: { $avg: "$fairnessScore" }, // 🔥 ADD THIS
    },
    },
    ]);

    const avgScore = avgScoreData[0]?.avgScore || 0;
    const avgFairness = avgScoreData[0]?.avgFairness || 1; // 🔥 ADD

    res.status(200).json({
      totalCandidates: total,
      selected,
      rejected,
      avgScore,
      avgFairness,
    });

  } catch (error) {
    console.error("🔥 ERROR:", error);
    res.status(500).json({ error: error.message });
  }
};