export const applyBiasGuard = (evalData, answers) => {
  let biasApplied = false;

  const avgLength =
    answers.reduce((a, b) => a + b.length, 0) / answers.length;

  // 🔥 Fix short-answer bias
  if (avgLength < 50) {
    evalData.clarity = Math.max(evalData.clarity, 5);
    biasApplied = true;
  }

  // 🔥 Detect buzzword stuffing
  const buzzwords = ["mern", "ai", "scalable", "optimized"];
  const buzzCount = answers
    .join(" ")
    .toLowerCase()
    .split(" ")
    .filter((w) => buzzwords.includes(w)).length;

  if (buzzCount > 5) {
    evalData.reasoning -= 1;
    biasApplied = true;
  }

  return {
    ...evalData,
    biasAdjusted: biasApplied,
    fairnessScore: biasApplied ? 0.9 : 1,
  };
};