import mongoose from "mongoose";

const evaluationSchema = new mongoose.Schema(
  {
    candidateId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Candidate",
      required: true,
    },

    // 🔥 Core scoring
    clarity: {
      type: Number,
      min: 0,
      max: 10,
    },
    relevance: {
      type: Number,
      min: 0,
      max: 10,
    },
    reasoning: {
      type: Number,
      min: 0,
      max: 10,
    },
    finalScore: {
      type: Number,
      index: true, // 🔥 for ranking queries
    },

    // 🔥 AI explanation
    explanation: [String],
    confidence: {
      type: Number,
      min: 0,
      max: 1,
    },

    // 🔥 Decision
    decision: {
      type: String,
      enum: ["Selected", "Rejected", "Borderline"],
      index: true,
    },
    reason: String,
    improvements: [String],

    // 🔥 Bias + fairness tracking (CORE FEATURE)
    biasAdjusted: {
      type: Boolean,
      default: false,
      index: true,
    },

    fairnessScore: {
      type: Number,
      default: 1,
      min: 0,
      max: 1,
    },

    // 🔥 NEW: Bias flags (VERY IMPACTFUL FOR DEMO)
    biasFlags: {
      gender: { type: Boolean, default: false },
      college: { type: Boolean, default: false },
      name: { type: Boolean, default: false },
    },
  },
  { timestamps: true }
);

export default mongoose.model("Evaluation", evaluationSchema);