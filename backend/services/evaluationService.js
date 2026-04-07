import { callGroq } from "./groqService.js";
import { extractJSON } from "../utils/parser.js";

export const evaluateAnswers = async (role, answers) => {
  const prompt = `
You are a senior FAANG interviewer.

STRICT ROLE-BASED EVALUATION.

Role: ${role}

Answers:
${answers.map((a, i) => `${i + 1}. ${a}`).join("\n")}

IMPORTANT RULES:
- Evaluate ONLY based on the given role
- If answers are unrelated to the role, penalize heavily
- Do NOT assume backend if role is DevOps or others
- Check if candidate demonstrates role-specific skills
- Ignore grammar, focus on technical relevance

For example:
- DevOps → CI/CD, Docker, Kubernetes, monitoring
- Backend → APIs, databases, scaling
- Frontend → UI, React, performance

Return ONLY JSON:
{
  "clarity": number,
  "relevance": number,
  "reasoning": number,
  "confidence": number,
  "decision": "Selected | Rejected | Borderline",
  "reason": "string",
  "explanation": ["role-specific feedback"],
  "improvements": ["role-specific improvements"]
}
`;

  const raw = await callGroq(prompt);
  return extractJSON(raw);
};