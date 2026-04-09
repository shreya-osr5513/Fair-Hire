import mongoose from "mongoose";

const logsSchema = new mongoose.Schema(
  {
    candidateId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Candidate",
    },

    // 🔥 Raw candidate input
    rawAnswers: [String],

    // 🔥 Raw AI response (before parsing)
    aiRaw: String,

    // 🔥 Structured evaluation snapshot
    finalEvaluation: {
      clarity: Number,
      relevance: Number,
      reasoning: Number,
      finalScore: Number,
      decision: String,
    },

    // 🔥 Bias audit tracking (VERY IMPORTANT)
    biasInfo: {
      biasAdjusted: Boolean,
      fairnessScore: Number,
      flags: {
        gender: Boolean,
        college: Boolean,
        name: Boolean,
      },
    },

    // 🔥 Metadata (future-proofing)
    role: String,
    anonId: String,

    timestamp: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Logs", logsSchema);