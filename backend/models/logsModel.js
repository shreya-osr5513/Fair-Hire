import mongoose from "mongoose";

const logsSchema = new mongoose.Schema(
  {
    candidateId: mongoose.Schema.Types.ObjectId,
    rawAnswers: [String],
    aiRaw: String,
    finalEvaluation: Object,
    timestamp: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Logs", logsSchema);