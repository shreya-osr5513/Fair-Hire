import mongoose from "mongoose";

const evaluationSchema = new mongoose.Schema(
  {
    candidateId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Candidate",
      required: true,
    },

    // Core scoring
    clarity: Number,
    relevance: Number,
    reasoning: Number,
    finalScore: Number,

    // AI explanation
    explanation: [String],
    confidence: Number,

    // Decision
    decision: {
      type: String,
      enum: ["Selected", "Rejected", "Borderline"],
    },
    reason: String,
    improvements: [String],

    // 🔥 Bias + fairness tracking (VERY IMPORTANT)
    biasAdjusted: {
      type: Boolean,
      default: false,
    },

    fairnessScore: {
      type: Number,
      default: 1, // 1 = fully fair, <1 = adjusted
    },
  },
  { timestamps: true }
);

export default mongoose.model("Evaluation", evaluationSchema);