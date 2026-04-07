export const buildExplanation = (evalData, role) => {
  return {
    summary: `Evaluation for ${role}`,
    decision: evalData.decision,
    reason: evalData.reason,
    strengths: evalData.explanation.filter((e) =>
      e.toLowerCase().includes("good")
    ),
    weaknesses: evalData.explanation.filter((e) =>
      e.toLowerCase().includes("lack")
    ),
    improvements: evalData.improvements,
    fairnessNote:
      "Evaluation is based only on technical content, not language fluency or background.",
  };
};