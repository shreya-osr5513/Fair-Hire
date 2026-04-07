export const calculateScore = (e) => {
  const score =
    (e.clarity + e.relevance + e.reasoning) / 3;

  return Number(score.toFixed(2));
};