// services/groqService.js
import Groq from "groq-sdk";

let groqClient = null;

const getGroq = () => {
  if (!groqClient) {
    const apiKey = process.env.GROQ_API_KEY;
    if (!apiKey) throw new Error("GROQ_API_KEY is missing from .env");
    groqClient = new Groq({ apiKey });
  }
  return groqClient;
};

export const callGroq = async (prompt) => {
  const groq = getGroq(); // ← initialized only when first called, after dotenv loads
  const res = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    messages: [{ role: "user", content: prompt }],
    temperature: 0.6,
  });
  return res.choices[0].message.content;
};