import { callGroq } from "./groqService.js";
import { extractJSON } from "../utils/parser.js";
import { ROLE_SKILLS } from "../utils/skills.js";

export const generateQuestions = async (role) => {
  const skills = ROLE_SKILLS[role] || ["General Programming"];

  const prompt = `
Generate 5 interview questions for role: ${role}

Focus skills:
${skills.join(", ")}

Rules:
- Cover multiple skills
- Real-world problems only

Return JSON:
{
  "questions": [
    { "skill": "string", "question": "string" }
  ]
}
`;

  const raw = await callGroq(prompt);
  return extractJSON(raw);
};