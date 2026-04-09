export const calculateScore = (e) => {
  // ✅ Weighted scoring (more realistic)
  const weights = {
    clarity: 0.3,
    relevance: 0.4, // 🔥 most important
    reasoning: 0.3,
  };

  let score =
    e.clarity * weights.clarity +
    e.relevance * weights.relevance +
    e.reasoning * weights.reasoning;

  // 🔥 Confidence adjustment (AI certainty)
  if (e.confidence) {
    score = score * (0.9 + e.confidence * 0.1);
  }

  // 🔥 Fairness adjustment (bias correction impact)
  if (e.fairnessScore && e.fairnessScore < 1) {
    score = score * e.fairnessScore;
  }

  // ✅ Normalize (0–10)
  score = Math.min(Math.max(score, 0), 10);

  return Number(score.toFixed(2));
};